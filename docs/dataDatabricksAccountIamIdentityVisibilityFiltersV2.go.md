# `dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2 <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2 | databricks_account_iam_identity_visibility_filters_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2(scope Construct, id *string, config DataDatabricksAccountIamIdentityVisibilityFiltersV2Config) DataDatabricksAccountIamIdentityVisibilityFiltersV2
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config">DataDatabricksAccountIamIdentityVisibilityFiltersV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `ResetPageSize` <a name="ResetPageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize"></a>

```go
func ResetPageSize()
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

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataDatabricksAccountIamIdentityVisibilityFiltersV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters">IdentityVisibilityFilters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput">PageSizeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput">ParentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize">PageSize</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent">Parent</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `IdentityVisibilityFilters`<sup>Required</sup> <a name="IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters"></a>

```go
func IdentityVisibilityFilters() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a>

---

##### `PageSizeInput`<sup>Optional</sup> <a name="PageSizeInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput"></a>

```go
func PageSizeInput() *f64
```

- *Type:* *f64

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput"></a>

```go
func ParentInput() *string
```

- *Type:* *string

---

##### `PageSize`<sup>Required</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize"></a>

```go
func PageSize() *f64
```

- *Type:* *f64

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent"></a>

```go
func Parent() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

&datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Parent: *string,
	PageSize: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent">Parent</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize">PageSize</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent"></a>

```go
Parent *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent | DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}.

---

##### `PageSize`<sup>Optional</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize"></a>

```go
PageSize *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size | DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

&datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters {
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name | DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

&datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact {
	ExternalId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId">ExternalId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}. |

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId"></a>

```go
ExternalId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

&datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix {
	DisplayNamePrefix: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}. |

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix"></a>

```go
DisplayNamePrefix *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

&datadatabricksaccountiamidentityvisibilityfiltersv2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex {
	DisplayNameRegex: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}. |

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex"></a>

```go
DisplayNameRegex *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId">ExternalId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput"></a>

```go
func ExternalIdInput() *string
```

- *Type:* *string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId"></a>

```go
func ExternalId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get"></a>

```go
func Get(index *f64) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType">PrincipalType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Exact`<sup>Required</sup> <a name="Exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact"></a>

```go
func Exact() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a>

---

##### `Prefix`<sup>Required</sup> <a name="Prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix"></a>

```go
func Prefix() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a>

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType"></a>

```go
func PrincipalType() *string
```

- *Type:* *string

---

##### `Regex`<sup>Required</sup> <a name="Regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex"></a>

```go
func Regex() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput">DisplayNamePrefixInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNamePrefixInput`<sup>Optional</sup> <a name="DisplayNamePrefixInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput"></a>

```go
func DisplayNamePrefixInput() *string
```

- *Type:* *string

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix"></a>

```go
func DisplayNamePrefix() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfiltersv2"

datadatabricksaccountiamidentityvisibilityfiltersv2.NewDataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput">DisplayNameRegexInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNameRegexInput`<sup>Optional</sup> <a name="DisplayNameRegexInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput"></a>

```go
func DisplayNameRegexInput() *string
```

- *Type:* *string

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex"></a>

```go
func DisplayNameRegex() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a>

---




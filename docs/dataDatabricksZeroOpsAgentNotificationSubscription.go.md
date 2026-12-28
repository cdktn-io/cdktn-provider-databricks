# `dataDatabricksZeroOpsAgentNotificationSubscription` Submodule <a name="`dataDatabricksZeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscription <a name="DataDatabricksZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscription(scope Construct, id *string, config DataDatabricksZeroOpsAgentNotificationSubscriptionConfig) DataDatabricksZeroOpsAgentNotificationSubscription
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```go
func PutProviderConfig(value DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```go
func ResetProviderConfig()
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

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscription_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscription_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscription_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscription_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataDatabricksZeroOpsAgentNotificationSubscription to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataDatabricksZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions">EventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput">ProviderConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `EventSubscriptions`<sup>Required</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```go
func EventSubscriptions() DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```go
func ProviderConfig() DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```go
func ProviderConfigInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

&datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	ProviderConfig: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#name \| DataDatabricksZeroOpsAgentNotificationSubscription#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config \| DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#name | DataDatabricksZeroOpsAgentNotificationSubscription#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```go
ProviderConfig DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config | DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

&datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions {
	EventType: *string,
	Receivers: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">EventType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type \| DataDatabricksZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">Receivers</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers \| DataDatabricksZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```go
EventType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type | DataDatabricksZeroOpsAgentNotificationSubscription#event_type}.

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```go
Receivers interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers | DataDatabricksZeroOpsAgentNotificationSubscription#receivers}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

&datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
	DestinationId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">DestinationId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id \| DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `DestinationId`<sup>Optional</sup> <a name="DestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```go
DestinationId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id | DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

&datadatabrickszeroopsagentnotificationsubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig {
	WorkspaceId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id \| DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```go
WorkspaceId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id | DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutReceivers` <a name="PutReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```go
func PutReceivers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* interface{}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">Receivers</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">EventTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">ReceiversInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">EventType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```go
func Receivers() DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `EventTypeInput`<sup>Optional</sup> <a name="EventTypeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```go
func EventTypeInput() *string
```

- *Type:* *string

---

##### `ReceiversInput`<sup>Optional</sup> <a name="ReceiversInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```go
func ReceiversInput() interface{}
```

- *Type:* interface{}

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```go
func EventType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDestinationId` <a name="ResetDestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```go
func ResetDestinationId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">DestinationIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">DestinationId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DestinationIdInput`<sup>Optional</sup> <a name="DestinationIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```go
func DestinationIdInput() *string
```

- *Type:* *string

---

##### `DestinationId`<sup>Required</sup> <a name="DestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```go
func DestinationId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagentnotificationsubscription"

datadatabrickszeroopsagentnotificationsubscription.NewDataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```go
func ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```go
func WorkspaceIdInput() *string
```

- *Type:* *string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```go
func WorkspaceId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---




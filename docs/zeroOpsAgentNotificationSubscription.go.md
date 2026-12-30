# `zeroOpsAgentNotificationSubscription` Submodule <a name="`zeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgentNotificationSubscription <a name="ZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscription(scope Construct, id *string, config ZeroOpsAgentNotificationSubscriptionConfig) ZeroOpsAgentNotificationSubscription
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions">PutEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions">ResetEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEventSubscriptions` <a name="PutEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions"></a>

```go
func PutEventSubscriptions(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions.parameter.value"></a>

- *Type:* interface{}

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```go
func PutProviderConfig(value ZeroOpsAgentNotificationSubscriptionProviderConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `ResetEventSubscriptions` <a name="ResetEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions"></a>

```go
func ResetEventSubscriptions()
```

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```go
func ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscription_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscription_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscription_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscription_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the ZeroOpsAgentNotificationSubscription to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing ZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions">EventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput">EventSubscriptionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput">ParentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput">ProviderConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent">Parent</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `EventSubscriptions`<sup>Required</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```go
func EventSubscriptions() ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```go
func ProviderConfig() ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `EventSubscriptionsInput`<sup>Optional</sup> <a name="EventSubscriptionsInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput"></a>

```go
func EventSubscriptionsInput() interface{}
```

- *Type:* interface{}

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput"></a>

```go
func ParentInput() *string
```

- *Type:* *string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```go
func ProviderConfigInput() interface{}
```

- *Type:* interface{}

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent"></a>

```go
func Parent() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentNotificationSubscriptionConfig <a name="ZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

&zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscriptionConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Parent: *string,
	EventSubscriptions: interface{},
	ProviderConfig: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent">Parent</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#parent \| ZeroOpsAgentNotificationSubscription#parent}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions">EventSubscriptions</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions \| ZeroOpsAgentNotificationSubscription#event_subscriptions}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#provider_config \| ZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent"></a>

```go
Parent *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#parent | ZeroOpsAgentNotificationSubscription#parent}.

---

##### `EventSubscriptions`<sup>Optional</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions"></a>

```go
EventSubscriptions interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions | ZeroOpsAgentNotificationSubscription#event_subscriptions}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```go
ProviderConfig ZeroOpsAgentNotificationSubscriptionProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#provider_config | ZeroOpsAgentNotificationSubscription#provider_config}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

&zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions {
	EventType: *string,
	Receivers: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">EventType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#event_type \| ZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">Receivers</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#receivers \| ZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```go
EventType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#event_type | ZeroOpsAgentNotificationSubscription#event_type}.

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```go
Receivers interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#receivers | ZeroOpsAgentNotificationSubscription#receivers}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

&zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
	DestinationId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">DestinationId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#destination_id \| ZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `DestinationId`<sup>Optional</sup> <a name="DestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```go
DestinationId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#destination_id | ZeroOpsAgentNotificationSubscription#destination_id}.

---

### ZeroOpsAgentNotificationSubscriptionProviderConfig <a name="ZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

&zeroopsagentnotificationsubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig {
	WorkspaceId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id \| ZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```go
WorkspaceId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id | ZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```go
func Get(index *f64) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">PutReceivers</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutReceivers` <a name="PutReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```go
func PutReceivers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* interface{}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">Receivers</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">EventTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">ReceiversInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">EventType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```go
func Receivers() ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `EventTypeInput`<sup>Optional</sup> <a name="EventTypeInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```go
func EventTypeInput() *string
```

- *Type:* *string

---

##### `ReceiversInput`<sup>Optional</sup> <a name="ReceiversInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```go
func ReceiversInput() interface{}
```

- *Type:* interface{}

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```go
func EventType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```go
func Get(index *f64) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">ResetDestinationId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDestinationId` <a name="ResetDestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```go
func ResetDestinationId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">DestinationIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">DestinationId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DestinationIdInput`<sup>Optional</sup> <a name="DestinationIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```go
func DestinationIdInput() *string
```

- *Type:* *string

---

##### `DestinationId`<sup>Required</sup> <a name="DestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```go
func DestinationId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/zeroopsagentnotificationsubscription"

zeroopsagentnotificationsubscription.NewZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```go
func ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```go
func WorkspaceIdInput() *string
```

- *Type:* *string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```go
func WorkspaceId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---




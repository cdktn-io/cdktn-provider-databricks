# `accountIamIdentityVisibilityFilterV2` Submodule <a name="`accountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AccountIamIdentityVisibilityFilterV2 <a name="AccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.NewAccountIamIdentityVisibilityFilterV2(scope Construct, id *string, config AccountIamIdentityVisibilityFilterV2Config) AccountIamIdentityVisibilityFilterV2
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact">PutExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix">PutPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex">PutRegex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact">ResetExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId">ResetIdentityVisibilityFilterId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix">ResetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex">ResetRegex</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutExact` <a name="PutExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact"></a>

```go
func PutExact(value AccountIamIdentityVisibilityFilterV2Exact)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `PutPrefix` <a name="PutPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix"></a>

```go
func PutPrefix(value AccountIamIdentityVisibilityFilterV2Prefix)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `PutRegex` <a name="PutRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex"></a>

```go
func PutRegex(value AccountIamIdentityVisibilityFilterV2Regex)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `ResetExact` <a name="ResetExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact"></a>

```go
func ResetExact()
```

##### `ResetIdentityVisibilityFilterId` <a name="ResetIdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId"></a>

```go
func ResetIdentityVisibilityFilterId()
```

##### `ResetPrefix` <a name="ResetPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix"></a>

```go
func ResetPrefix()
```

##### `ResetRegex` <a name="ResetRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex"></a>

```go
func ResetRegex()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput">ExactInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput">IdentityVisibilityFilterIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput">ParentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput">PrefixInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput">PrincipalTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput">RegexInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId">IdentityVisibilityFilterId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent">Parent</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType">PrincipalType</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Exact`<sup>Required</sup> <a name="Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact"></a>

```go
func Exact() AccountIamIdentityVisibilityFilterV2ExactOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Prefix`<sup>Required</sup> <a name="Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```go
func Prefix() AccountIamIdentityVisibilityFilterV2PrefixOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `Regex`<sup>Required</sup> <a name="Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex"></a>

```go
func Regex() AccountIamIdentityVisibilityFilterV2RegexOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `ExactInput`<sup>Optional</sup> <a name="ExactInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput"></a>

```go
func ExactInput() interface{}
```

- *Type:* interface{}

---

##### `IdentityVisibilityFilterIdInput`<sup>Optional</sup> <a name="IdentityVisibilityFilterIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput"></a>

```go
func IdentityVisibilityFilterIdInput() *string
```

- *Type:* *string

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput"></a>

```go
func ParentInput() *string
```

- *Type:* *string

---

##### `PrefixInput`<sup>Optional</sup> <a name="PrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput"></a>

```go
func PrefixInput() interface{}
```

- *Type:* interface{}

---

##### `PrincipalTypeInput`<sup>Optional</sup> <a name="PrincipalTypeInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput"></a>

```go
func PrincipalTypeInput() *string
```

- *Type:* *string

---

##### `RegexInput`<sup>Optional</sup> <a name="RegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput"></a>

```go
func RegexInput() interface{}
```

- *Type:* interface{}

---

##### `IdentityVisibilityFilterId`<sup>Required</sup> <a name="IdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId"></a>

```go
func IdentityVisibilityFilterId() *string
```

- *Type:* *string

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent"></a>

```go
func Parent() *string
```

- *Type:* *string

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```go
func PrincipalType() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AccountIamIdentityVisibilityFilterV2Config <a name="AccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

&accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2Config {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Parent: *string,
	PrincipalType: *string,
	Exact: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact,
	IdentityVisibilityFilterId: *string,
	Prefix: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix,
	Regex: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent">Parent</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType">PrincipalType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId">IdentityVisibilityFilterId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent"></a>

```go
Parent *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType"></a>

```go
PrincipalType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `Exact`<sup>Optional</sup> <a name="Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact"></a>

```go
Exact AccountIamIdentityVisibilityFilterV2Exact
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `IdentityVisibilityFilterId`<sup>Optional</sup> <a name="IdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId"></a>

```go
IdentityVisibilityFilterId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `Prefix`<sup>Optional</sup> <a name="Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix"></a>

```go
Prefix AccountIamIdentityVisibilityFilterV2Prefix
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `Regex`<sup>Optional</sup> <a name="Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex"></a>

```go
Regex AccountIamIdentityVisibilityFilterV2Regex
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

### AccountIamIdentityVisibilityFilterV2Exact <a name="AccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

&accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2Exact {
	ExternalId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId">ExternalId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id \| AccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```go
ExternalId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

### AccountIamIdentityVisibilityFilterV2Prefix <a name="AccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

&accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2Prefix {
	DisplayNamePrefix: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix \| AccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```go
DisplayNamePrefix *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### AccountIamIdentityVisibilityFilterV2Regex <a name="AccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

&accountiamidentityvisibilityfilterv2.AccountIamIdentityVisibilityFilterV2Regex {
	DisplayNameRegex: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex \| AccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```go
DisplayNameRegex *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### AccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="AccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.NewAccountIamIdentityVisibilityFilterV2ExactOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AccountIamIdentityVisibilityFilterV2ExactOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">ExternalId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```go
func ExternalIdInput() *string
```

- *Type:* *string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```go
func ExternalId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="AccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.NewAccountIamIdentityVisibilityFilterV2PrefixOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AccountIamIdentityVisibilityFilterV2PrefixOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">DisplayNamePrefixInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNamePrefixInput`<sup>Optional</sup> <a name="DisplayNamePrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```go
func DisplayNamePrefixInput() *string
```

- *Type:* *string

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```go
func DisplayNamePrefix() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="AccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/accountiamidentityvisibilityfilterv2"

accountiamidentityvisibilityfilterv2.NewAccountIamIdentityVisibilityFilterV2RegexOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AccountIamIdentityVisibilityFilterV2RegexOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">DisplayNameRegexInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNameRegexInput`<sup>Optional</sup> <a name="DisplayNameRegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```go
func DisplayNameRegexInput() *string
```

- *Type:* *string

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```go
func DisplayNameRegex() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---




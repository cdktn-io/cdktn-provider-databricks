# `accountIamIdentityVisibilityFilterV2` Submodule <a name="`accountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AccountIamIdentityVisibilityFilterV2 <a name="AccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  parent: str,
  principal_type: str,
  exact: AccountIamIdentityVisibilityFilterV2Exact = None,
  identity_visibility_filter_id: str = None,
  prefix: AccountIamIdentityVisibilityFilterV2Prefix = None,
  regex: AccountIamIdentityVisibilityFilterV2Regex = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.principalType">principal_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.identityVisibilityFilterId">identity_visibility_filter_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.parent"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `principal_type`<sup>Required</sup> <a name="principal_type" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.principalType"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `exact`<sup>Optional</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.exact"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `identity_visibility_filter_id`<sup>Optional</sup> <a name="identity_visibility_filter_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.identityVisibilityFilterId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.prefix"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `regex`<sup>Optional</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.regex"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact">put_exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix">put_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex">put_regex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact">reset_exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId">reset_identity_visibility_filter_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix">reset_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex">reset_regex</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_exact` <a name="put_exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact"></a>

```python
def put_exact(
  external_id: str
) -> None
```

###### `external_id`<sup>Required</sup> <a name="external_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact.parameter.externalId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

##### `put_prefix` <a name="put_prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix"></a>

```python
def put_prefix(
  display_name_prefix: str
) -> None
```

###### `display_name_prefix`<sup>Required</sup> <a name="display_name_prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix.parameter.displayNamePrefix"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

##### `put_regex` <a name="put_regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex"></a>

```python
def put_regex(
  display_name_regex: str
) -> None
```

###### `display_name_regex`<sup>Required</sup> <a name="display_name_regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex.parameter.displayNameRegex"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

##### `reset_exact` <a name="reset_exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact"></a>

```python
def reset_exact() -> None
```

##### `reset_identity_visibility_filter_id` <a name="reset_identity_visibility_filter_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId"></a>

```python
def reset_identity_visibility_filter_id() -> None
```

##### `reset_prefix` <a name="reset_prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix"></a>

```python
def reset_prefix() -> None
```

##### `reset_regex` <a name="reset_regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex"></a>

```python
def reset_regex() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.is_construct(
  x: typing.Any
)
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

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput">exact_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput">identity_visibility_filter_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput">parent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput">prefix_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput">principal_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput">regex_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId">identity_visibility_filter_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent">parent</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType">principal_type</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact"></a>

```python
exact: AccountIamIdentityVisibilityFilterV2ExactOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```python
prefix: AccountIamIdentityVisibilityFilterV2PrefixOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex"></a>

```python
regex: AccountIamIdentityVisibilityFilterV2RegexOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `exact_input`<sup>Optional</sup> <a name="exact_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput"></a>

```python
exact_input: IResolvable | AccountIamIdentityVisibilityFilterV2Exact
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `identity_visibility_filter_id_input`<sup>Optional</sup> <a name="identity_visibility_filter_id_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput"></a>

```python
identity_visibility_filter_id_input: str
```

- *Type:* str

---

##### `parent_input`<sup>Optional</sup> <a name="parent_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput"></a>

```python
parent_input: str
```

- *Type:* str

---

##### `prefix_input`<sup>Optional</sup> <a name="prefix_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput"></a>

```python
prefix_input: IResolvable | AccountIamIdentityVisibilityFilterV2Prefix
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `principal_type_input`<sup>Optional</sup> <a name="principal_type_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput"></a>

```python
principal_type_input: str
```

- *Type:* str

---

##### `regex_input`<sup>Optional</sup> <a name="regex_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput"></a>

```python
regex_input: IResolvable | AccountIamIdentityVisibilityFilterV2Regex
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `identity_visibility_filter_id`<sup>Required</sup> <a name="identity_visibility_filter_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId"></a>

```python
identity_visibility_filter_id: str
```

- *Type:* str

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent"></a>

```python
parent: str
```

- *Type:* str

---

##### `principal_type`<sup>Required</sup> <a name="principal_type" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```python
principal_type: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AccountIamIdentityVisibilityFilterV2Config <a name="AccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  parent: str,
  principal_type: str,
  exact: AccountIamIdentityVisibilityFilterV2Exact = None,
  identity_visibility_filter_id: str = None,
  prefix: AccountIamIdentityVisibilityFilterV2Prefix = None,
  regex: AccountIamIdentityVisibilityFilterV2Regex = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType">principal_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId">identity_visibility_filter_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent"></a>

```python
parent: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `principal_type`<sup>Required</sup> <a name="principal_type" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType"></a>

```python
principal_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `exact`<sup>Optional</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact"></a>

```python
exact: AccountIamIdentityVisibilityFilterV2Exact
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `identity_visibility_filter_id`<sup>Optional</sup> <a name="identity_visibility_filter_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId"></a>

```python
identity_visibility_filter_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix"></a>

```python
prefix: AccountIamIdentityVisibilityFilterV2Prefix
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `regex`<sup>Optional</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex"></a>

```python
regex: AccountIamIdentityVisibilityFilterV2Regex
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

### AccountIamIdentityVisibilityFilterV2Exact <a name="AccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact(
  external_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId">external_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id \| AccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `external_id`<sup>Required</sup> <a name="external_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```python
external_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

### AccountIamIdentityVisibilityFilterV2Prefix <a name="AccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix(
  display_name_prefix: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">display_name_prefix</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix \| AccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `display_name_prefix`<sup>Required</sup> <a name="display_name_prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```python
display_name_prefix: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### AccountIamIdentityVisibilityFilterV2Regex <a name="AccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex(
  display_name_regex: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">display_name_regex</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex \| AccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `display_name_regex`<sup>Required</sup> <a name="display_name_regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```python
display_name_regex: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### AccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="AccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">external_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">external_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `external_id_input`<sup>Optional</sup> <a name="external_id_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```python
external_id_input: str
```

- *Type:* str

---

##### `external_id`<sup>Required</sup> <a name="external_id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```python
external_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AccountIamIdentityVisibilityFilterV2Exact
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---


### AccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="AccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">display_name_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">display_name_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display_name_prefix_input`<sup>Optional</sup> <a name="display_name_prefix_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```python
display_name_prefix_input: str
```

- *Type:* str

---

##### `display_name_prefix`<sup>Required</sup> <a name="display_name_prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```python
display_name_prefix: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AccountIamIdentityVisibilityFilterV2Prefix
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---


### AccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="AccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import account_iam_identity_visibility_filter_v2

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">display_name_regex_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">display_name_regex</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display_name_regex_input`<sup>Optional</sup> <a name="display_name_regex_input" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```python
display_name_regex_input: str
```

- *Type:* str

---

##### `display_name_regex`<sup>Required</sup> <a name="display_name_regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```python
display_name_regex: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AccountIamIdentityVisibilityFilterV2Regex
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---




# `zeroOpsAgentNotificationSubscription` Submodule <a name="`zeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgentNotificationSubscription <a name="ZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription(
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
  event_subscriptions: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions] = None,
  provider_config: ZeroOpsAgentNotificationSubscriptionProviderConfig = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent \| ZeroOpsAgentNotificationSubscription#parent}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.eventSubscriptions">event_subscriptions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions \| ZeroOpsAgentNotificationSubscription#event_subscriptions}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config \| ZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.parent"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent | ZeroOpsAgentNotificationSubscription#parent}.

---

##### `event_subscriptions`<sup>Optional</sup> <a name="event_subscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.eventSubscriptions"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions | ZeroOpsAgentNotificationSubscription#event_subscriptions}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config | ZeroOpsAgentNotificationSubscription#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions">put_event_subscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions">reset_event_subscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig">reset_provider_config</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_event_subscriptions` <a name="put_event_subscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions"></a>

```python
def put_event_subscriptions(
  value: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]

---

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id | ZeroOpsAgentNotificationSubscription#workspace_id}.

---

##### `reset_event_subscriptions` <a name="reset_event_subscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions"></a>

```python
def reset_event_subscriptions() -> None
```

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the ZeroOpsAgentNotificationSubscription to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing ZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions">event_subscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput">event_subscriptions_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput">parent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent">parent</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `event_subscriptions`<sup>Required</sup> <a name="event_subscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```python
event_subscriptions: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```python
provider_config: ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `event_subscriptions_input`<sup>Optional</sup> <a name="event_subscriptions_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput"></a>

```python
event_subscriptions_input: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]

---

##### `parent_input`<sup>Optional</sup> <a name="parent_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput"></a>

```python
parent_input: str
```

- *Type:* str

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | ZeroOpsAgentNotificationSubscriptionProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent"></a>

```python
parent: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentNotificationSubscriptionConfig <a name="ZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  parent: str,
  event_subscriptions: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions] = None,
  provider_config: ZeroOpsAgentNotificationSubscriptionProviderConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent \| ZeroOpsAgentNotificationSubscription#parent}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions">event_subscriptions</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions \| ZeroOpsAgentNotificationSubscription#event_subscriptions}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config \| ZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent"></a>

```python
parent: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent | ZeroOpsAgentNotificationSubscription#parent}.

---

##### `event_subscriptions`<sup>Optional</sup> <a name="event_subscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions"></a>

```python
event_subscriptions: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions | ZeroOpsAgentNotificationSubscription#event_subscriptions}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```python
provider_config: ZeroOpsAgentNotificationSubscriptionProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config | ZeroOpsAgentNotificationSubscription#provider_config}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions(
  event_type: str,
  receivers: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">event_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type \| ZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">receivers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers \| ZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `event_type`<sup>Required</sup> <a name="event_type" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```python
event_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type | ZeroOpsAgentNotificationSubscription#event_type}.

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```python
receivers: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers | ZeroOpsAgentNotificationSubscription#receivers}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers(
  destination_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">destination_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id \| ZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `destination_id`<sup>Optional</sup> <a name="destination_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```python
destination_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id | ZeroOpsAgentNotificationSubscription#destination_id}.

---

### ZeroOpsAgentNotificationSubscriptionProviderConfig <a name="ZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id \| ZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id | ZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptions]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">put_receivers</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_receivers` <a name="put_receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```python
def put_receivers(
  value: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">receivers</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">event_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">receivers_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">event_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```python
receivers: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `event_type_input`<sup>Optional</sup> <a name="event_type_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```python
event_type_input: str
```

- *Type:* str

---

##### `receivers_input`<sup>Optional</sup> <a name="receivers_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```python
receivers_input: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]

---

##### `event_type`<sup>Required</sup> <a name="event_type" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```python
event_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">reset_destination_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_destination_id` <a name="reset_destination_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```python
def reset_destination_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">destination_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">destination_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `destination_id_input`<sup>Optional</sup> <a name="destination_id_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```python
destination_id_input: str
```

- *Type:* str

---

##### `destination_id`<sup>Required</sup> <a name="destination_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```python
destination_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent_notification_subscription

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentNotificationSubscriptionProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---




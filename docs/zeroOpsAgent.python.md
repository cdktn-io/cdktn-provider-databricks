# `zeroOpsAgent` Submodule <a name="`zeroOpsAgent` Submodule" id="@cdktn/provider-databricks.zeroOpsAgent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgent <a name="ZeroOpsAgent" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent | databricks_zero_ops_agent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgent(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  display_name: str,
  automatic_maintenance: ZeroOpsAgentAutomaticMaintenance = None,
  custom_instructions_path: str = None,
  description: str = None,
  pause_status: str = None,
  provider_config: ZeroOpsAgentProviderConfig = None,
  run_as: ZeroOpsAgentRunAs = None,
  scope: ZeroOpsAgentScope = None,
  zero_ops_agent_id: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.displayName">display_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name \| ZeroOpsAgent#display_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.automaticMaintenance">automatic_maintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance \| ZeroOpsAgent#automatic_maintenance}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.customInstructionsPath">custom_instructions_path</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path \| ZeroOpsAgent#custom_instructions_path}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.description">description</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description \| ZeroOpsAgent#description}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.pauseStatus">pause_status</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status \| ZeroOpsAgent#pause_status}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config \| ZeroOpsAgent#provider_config}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope \| ZeroOpsAgent#scope}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.zeroOpsAgentId">zero_ops_agent_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id \| ZeroOpsAgent#zero_ops_agent_id}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.displayName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name | ZeroOpsAgent#display_name}.

---

##### `automatic_maintenance`<sup>Optional</sup> <a name="automatic_maintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.automaticMaintenance"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance | ZeroOpsAgent#automatic_maintenance}.

---

##### `custom_instructions_path`<sup>Optional</sup> <a name="custom_instructions_path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.customInstructionsPath"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path | ZeroOpsAgent#custom_instructions_path}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.description"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description | ZeroOpsAgent#description}.

---

##### `pause_status`<sup>Optional</sup> <a name="pause_status" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.pauseStatus"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status | ZeroOpsAgent#pause_status}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config | ZeroOpsAgent#provider_config}.

---

##### `run_as`<sup>Optional</sup> <a name="run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.runAs"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope | ZeroOpsAgent#scope}.

---

##### `zero_ops_agent_id`<sup>Optional</sup> <a name="zero_ops_agent_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.zeroOpsAgentId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id | ZeroOpsAgent#zero_ops_agent_id}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance">put_automatic_maintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs">put_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope">put_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetAutomaticMaintenance">reset_automatic_maintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetCustomInstructionsPath">reset_custom_instructions_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetPauseStatus">reset_pause_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetProviderConfig">reset_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetRunAs">reset_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetZeroOpsAgentId">reset_zero_ops_agent_id</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_automatic_maintenance` <a name="put_automatic_maintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance"></a>

```python
def put_automatic_maintenance(
  mode: str = None
) -> None
```

###### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance.parameter.mode"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#mode | ZeroOpsAgent#mode}.

---

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#workspace_id | ZeroOpsAgent#workspace_id}.

---

##### `put_run_as` <a name="put_run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs"></a>

```python
def put_run_as(
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

##### `put_scope` <a name="put_scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope"></a>

```python
def put_scope(
  exclude: IResolvable | typing.List[ZeroOpsAgentScopeExclude] = None,
  include: IResolvable | typing.List[ZeroOpsAgentScopeInclude] = None
) -> None
```

###### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope.parameter.exclude"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#exclude | ZeroOpsAgent#exclude}.

---

###### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope.parameter.include"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#include | ZeroOpsAgent#include}.

---

##### `reset_automatic_maintenance` <a name="reset_automatic_maintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetAutomaticMaintenance"></a>

```python
def reset_automatic_maintenance() -> None
```

##### `reset_custom_instructions_path` <a name="reset_custom_instructions_path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetCustomInstructionsPath"></a>

```python
def reset_custom_instructions_path() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_pause_status` <a name="reset_pause_status" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetPauseStatus"></a>

```python
def reset_pause_status() -> None
```

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```

##### `reset_run_as` <a name="reset_run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetRunAs"></a>

```python
def reset_run_as() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_zero_ops_agent_id` <a name="reset_zero_ops_agent_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetZeroOpsAgentId"></a>

```python
def reset_zero_ops_agent_id() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a ZeroOpsAgent resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isConstruct"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgent.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgent.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgent.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgent.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a ZeroOpsAgent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the ZeroOpsAgent to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing ZeroOpsAgent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenance">automatic_maintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference">ZeroOpsAgentAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.createTime">create_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference">ZeroOpsAgentProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference">ZeroOpsAgentRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference">ZeroOpsAgentScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.updateTime">update_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenanceInput">automatic_maintenance_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPathInput">custom_instructions_path_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayNameInput">display_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatusInput">pause_status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAsInput">run_as_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scopeInput">scope_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentIdInput">zero_ops_agent_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPath">custom_instructions_path</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayName">display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatus">pause_status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentId">zero_ops_agent_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `automatic_maintenance`<sup>Required</sup> <a name="automatic_maintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenance"></a>

```python
automatic_maintenance: ZeroOpsAgentAutomaticMaintenanceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference">ZeroOpsAgentAutomaticMaintenanceOutputReference</a>

---

##### `create_time`<sup>Required</sup> <a name="create_time" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.createTime"></a>

```python
create_time: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfig"></a>

```python
provider_config: ZeroOpsAgentProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference">ZeroOpsAgentProviderConfigOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAs"></a>

```python
run_as: ZeroOpsAgentRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference">ZeroOpsAgentRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scope"></a>

```python
scope: ZeroOpsAgentScopeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference">ZeroOpsAgentScopeOutputReference</a>

---

##### `update_time`<sup>Required</sup> <a name="update_time" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.updateTime"></a>

```python
update_time: str
```

- *Type:* str

---

##### `automatic_maintenance_input`<sup>Optional</sup> <a name="automatic_maintenance_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenanceInput"></a>

```python
automatic_maintenance_input: IResolvable | ZeroOpsAgentAutomaticMaintenance
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

---

##### `custom_instructions_path_input`<sup>Optional</sup> <a name="custom_instructions_path_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPathInput"></a>

```python
custom_instructions_path_input: str
```

- *Type:* str

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `display_name_input`<sup>Optional</sup> <a name="display_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayNameInput"></a>

```python
display_name_input: str
```

- *Type:* str

---

##### `pause_status_input`<sup>Optional</sup> <a name="pause_status_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatusInput"></a>

```python
pause_status_input: str
```

- *Type:* str

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | ZeroOpsAgentProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

---

##### `run_as_input`<sup>Optional</sup> <a name="run_as_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAsInput"></a>

```python
run_as_input: IResolvable | ZeroOpsAgentRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scopeInput"></a>

```python
scope_input: IResolvable | ZeroOpsAgentScope
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

---

##### `zero_ops_agent_id_input`<sup>Optional</sup> <a name="zero_ops_agent_id_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentIdInput"></a>

```python
zero_ops_agent_id_input: str
```

- *Type:* str

---

##### `custom_instructions_path`<sup>Required</sup> <a name="custom_instructions_path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPath"></a>

```python
custom_instructions_path: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

---

##### `pause_status`<sup>Required</sup> <a name="pause_status" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatus"></a>

```python
pause_status: str
```

- *Type:* str

---

##### `zero_ops_agent_id`<sup>Required</sup> <a name="zero_ops_agent_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentId"></a>

```python
zero_ops_agent_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentAutomaticMaintenance <a name="ZeroOpsAgentAutomaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance(
  mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.property.mode">mode</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#mode \| ZeroOpsAgent#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.property.mode"></a>

```python
mode: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#mode | ZeroOpsAgent#mode}.

---

### ZeroOpsAgentConfig <a name="ZeroOpsAgentConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  display_name: str,
  automatic_maintenance: ZeroOpsAgentAutomaticMaintenance = None,
  custom_instructions_path: str = None,
  description: str = None,
  pause_status: str = None,
  provider_config: ZeroOpsAgentProviderConfig = None,
  run_as: ZeroOpsAgentRunAs = None,
  scope: ZeroOpsAgentScope = None,
  zero_ops_agent_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.displayName">display_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name \| ZeroOpsAgent#display_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.automaticMaintenance">automatic_maintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance \| ZeroOpsAgent#automatic_maintenance}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.customInstructionsPath">custom_instructions_path</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path \| ZeroOpsAgent#custom_instructions_path}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.description">description</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description \| ZeroOpsAgent#description}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.pauseStatus">pause_status</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status \| ZeroOpsAgent#pause_status}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config \| ZeroOpsAgent#provider_config}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope \| ZeroOpsAgent#scope}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.zeroOpsAgentId">zero_ops_agent_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id \| ZeroOpsAgent#zero_ops_agent_id}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name | ZeroOpsAgent#display_name}.

---

##### `automatic_maintenance`<sup>Optional</sup> <a name="automatic_maintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.automaticMaintenance"></a>

```python
automatic_maintenance: ZeroOpsAgentAutomaticMaintenance
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance | ZeroOpsAgent#automatic_maintenance}.

---

##### `custom_instructions_path`<sup>Optional</sup> <a name="custom_instructions_path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.customInstructionsPath"></a>

```python
custom_instructions_path: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path | ZeroOpsAgent#custom_instructions_path}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.description"></a>

```python
description: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description | ZeroOpsAgent#description}.

---

##### `pause_status`<sup>Optional</sup> <a name="pause_status" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.pauseStatus"></a>

```python
pause_status: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status | ZeroOpsAgent#pause_status}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.providerConfig"></a>

```python
provider_config: ZeroOpsAgentProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config | ZeroOpsAgent#provider_config}.

---

##### `run_as`<sup>Optional</sup> <a name="run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.runAs"></a>

```python
run_as: ZeroOpsAgentRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.scope"></a>

```python
scope: ZeroOpsAgentScope
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope | ZeroOpsAgent#scope}.

---

##### `zero_ops_agent_id`<sup>Optional</sup> <a name="zero_ops_agent_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.zeroOpsAgentId"></a>

```python
zero_ops_agent_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id | ZeroOpsAgent#zero_ops_agent_id}.

---

### ZeroOpsAgentProviderConfig <a name="ZeroOpsAgentProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#workspace_id \| ZeroOpsAgent#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#workspace_id | ZeroOpsAgent#workspace_id}.

---

### ZeroOpsAgentRunAs <a name="ZeroOpsAgentRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentRunAs(
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScope <a name="ZeroOpsAgentScope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScope(
  exclude: IResolvable | typing.List[ZeroOpsAgentScopeExclude] = None,
  include: IResolvable | typing.List[ZeroOpsAgentScopeInclude] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.exclude">exclude</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#exclude \| ZeroOpsAgent#exclude}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.include">include</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#include \| ZeroOpsAgent#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.exclude"></a>

```python
exclude: IResolvable | typing.List[ZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#exclude | ZeroOpsAgent#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.include"></a>

```python
include: IResolvable | typing.List[ZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#include | ZeroOpsAgent#include}.

---

### ZeroOpsAgentScopeExclude <a name="ZeroOpsAgentScopeExclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeExclude(
  job_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id \| ZeroOpsAgent#job_id}. |

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id | ZeroOpsAgent#job_id}.

---

### ZeroOpsAgentScopeInclude <a name="ZeroOpsAgentScopeInclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeInclude(
  all_accessible: ZeroOpsAgentScopeIncludeAllAccessible = None,
  job_id: str = None,
  owner: ZeroOpsAgentScopeIncludeOwner = None,
  run_as: ZeroOpsAgentScopeIncludeRunAs = None,
  schema: str = None,
  tag: ZeroOpsAgentScopeIncludeTag = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#all_accessible \| ZeroOpsAgent#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id \| ZeroOpsAgent#job_id}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#owner \| ZeroOpsAgent#owner}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.schema">schema</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#schema \| ZeroOpsAgent#schema}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#tag \| ZeroOpsAgent#tag}. |

---

##### `all_accessible`<sup>Optional</sup> <a name="all_accessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.allAccessible"></a>

```python
all_accessible: ZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#all_accessible | ZeroOpsAgent#all_accessible}.

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id | ZeroOpsAgent#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.owner"></a>

```python
owner: ZeroOpsAgentScopeIncludeOwner
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#owner | ZeroOpsAgent#owner}.

---

##### `run_as`<sup>Optional</sup> <a name="run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.runAs"></a>

```python
run_as: ZeroOpsAgentScopeIncludeRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.schema"></a>

```python
schema: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#schema | ZeroOpsAgent#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.tag"></a>

```python
tag: ZeroOpsAgentScopeIncludeTag
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#tag | ZeroOpsAgent#tag}.

---

### ZeroOpsAgentScopeIncludeAllAccessible <a name="ZeroOpsAgentScopeIncludeAllAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible(
  resource_types: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

### ZeroOpsAgentScopeIncludeOwner <a name="ZeroOpsAgentScopeIncludeOwner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScopeIncludeRunAs <a name="ZeroOpsAgentScopeIncludeRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScopeIncludeTag <a name="ZeroOpsAgentScopeIncludeTag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeTag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#key \| ZeroOpsAgent#key}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#value \| ZeroOpsAgent#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#key | ZeroOpsAgent#key}.

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#value | ZeroOpsAgent#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentAutomaticMaintenanceOutputReference <a name="ZeroOpsAgentAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode">reset_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_mode` <a name="reset_mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode"></a>

```python
def reset_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentAutomaticMaintenance
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

---


### ZeroOpsAgentProviderConfigOutputReference <a name="ZeroOpsAgentProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

---


### ZeroOpsAgentRunAsOutputReference <a name="ZeroOpsAgentRunAsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

---


### ZeroOpsAgentScopeExcludeList <a name="ZeroOpsAgentScopeExcludeList" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeExcludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ZeroOpsAgentScopeExcludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]

---


### ZeroOpsAgentScopeExcludeOutputReference <a name="ZeroOpsAgentScopeExcludeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeExclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>

---


### ZeroOpsAgentScopeIncludeAllAccessibleOutputReference <a name="ZeroOpsAgentScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

---


### ZeroOpsAgentScopeIncludeList <a name="ZeroOpsAgentScopeIncludeList" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> ZeroOpsAgentScopeIncludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[ZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]

---


### ZeroOpsAgentScopeIncludeOutputReference <a name="ZeroOpsAgentScopeIncludeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible">put_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner">put_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs">put_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag">put_tag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible">reset_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetOwner">reset_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetRunAs">reset_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetSchema">reset_schema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetTag">reset_tag</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_all_accessible` <a name="put_all_accessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible"></a>

```python
def put_all_accessible(
  resource_types: typing.List[str] = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `put_owner` <a name="put_owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner"></a>

```python
def put_owner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

##### `put_run_as` <a name="put_run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs"></a>

```python
def put_run_as(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

##### `put_tag` <a name="put_tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag"></a>

```python
def put_tag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#key | ZeroOpsAgent#key}.

---

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

###### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#value | ZeroOpsAgent#value}.

---

##### `reset_all_accessible` <a name="reset_all_accessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible"></a>

```python
def reset_all_accessible() -> None
```

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```

##### `reset_owner` <a name="reset_owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetOwner"></a>

```python
def reset_owner() -> None
```

##### `reset_run_as` <a name="reset_run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetRunAs"></a>

```python
def reset_run_as() -> None
```

##### `reset_schema` <a name="reset_schema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetSchema"></a>

```python
def reset_schema() -> None
```

##### `reset_tag` <a name="reset_tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetTag"></a>

```python
def reset_tag() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference">ZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference">ZeroOpsAgentScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference">ZeroOpsAgentScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference">ZeroOpsAgentScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput">all_accessible_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.ownerInput">owner_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAsInput">run_as_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schemaInput">schema_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tagInput">tag_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schema">schema</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `all_accessible`<sup>Required</sup> <a name="all_accessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessible"></a>

```python
all_accessible: ZeroOpsAgentScopeIncludeAllAccessibleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference">ZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.owner"></a>

```python
owner: ZeroOpsAgentScopeIncludeOwnerOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference">ZeroOpsAgentScopeIncludeOwnerOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAs"></a>

```python
run_as: ZeroOpsAgentScopeIncludeRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference">ZeroOpsAgentScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tag"></a>

```python
tag: ZeroOpsAgentScopeIncludeTagOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference">ZeroOpsAgentScopeIncludeTagOutputReference</a>

---

##### `all_accessible_input`<sup>Optional</sup> <a name="all_accessible_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput"></a>

```python
all_accessible_input: IResolvable | ZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.ownerInput"></a>

```python
owner_input: IResolvable | ZeroOpsAgentScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

---

##### `run_as_input`<sup>Optional</sup> <a name="run_as_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAsInput"></a>

```python
run_as_input: IResolvable | ZeroOpsAgentScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

---

##### `schema_input`<sup>Optional</sup> <a name="schema_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schemaInput"></a>

```python
schema_input: str
```

- *Type:* str

---

##### `tag_input`<sup>Optional</sup> <a name="tag_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tagInput"></a>

```python
tag_input: IResolvable | ZeroOpsAgentScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schema"></a>

```python
schema: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeInclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>

---


### ZeroOpsAgentScopeIncludeOwnerOutputReference <a name="ZeroOpsAgentScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

---


### ZeroOpsAgentScopeIncludeRunAsOutputReference <a name="ZeroOpsAgentScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

---


### ZeroOpsAgentScopeIncludeTagOutputReference <a name="ZeroOpsAgentScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

---


### ZeroOpsAgentScopeOutputReference <a name="ZeroOpsAgentScopeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import zero_ops_agent

zeroOpsAgent.ZeroOpsAgentScopeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude">put_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude">put_include</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetExclude">reset_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetInclude">reset_include</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_exclude` <a name="put_exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude"></a>

```python
def put_exclude(
  value: IResolvable | typing.List[ZeroOpsAgentScopeExclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]

---

##### `put_include` <a name="put_include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude"></a>

```python
def put_include(
  value: IResolvable | typing.List[ZeroOpsAgentScopeInclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]

---

##### `reset_exclude` <a name="reset_exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetExclude"></a>

```python
def reset_exclude() -> None
```

##### `reset_include` <a name="reset_include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetInclude"></a>

```python
def reset_include() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList">ZeroOpsAgentScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList">ZeroOpsAgentScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.excludeInput">exclude_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.includeInput">include_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.exclude"></a>

```python
exclude: ZeroOpsAgentScopeExcludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList">ZeroOpsAgentScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.include"></a>

```python
include: ZeroOpsAgentScopeIncludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList">ZeroOpsAgentScopeIncludeList</a>

---

##### `exclude_input`<sup>Optional</sup> <a name="exclude_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.excludeInput"></a>

```python
exclude_input: IResolvable | typing.List[ZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>]

---

##### `include_input`<sup>Optional</sup> <a name="include_input" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.includeInput"></a>

```python
include_input: IResolvable | typing.List[ZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | ZeroOpsAgentScope
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

---




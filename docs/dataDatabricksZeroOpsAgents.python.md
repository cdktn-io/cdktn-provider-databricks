# `dataDatabricksZeroOpsAgents` Submodule <a name="`dataDatabricksZeroOpsAgents` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgents <a name="DataDatabricksZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents | databricks_zero_ops_agents}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  page_size: typing.Union[int, float] = None,
  provider_config: DataDatabricksZeroOpsAgentsProviderConfig = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `page_size`<sup>Optional</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.pageSize"></a>

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize">reset_page_size</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig">reset_provider_config</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

##### `reset_page_size` <a name="reset_page_size" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize"></a>

```python
def reset_page_size() -> None
```

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatabricksZeroOpsAgents to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatabricksZeroOpsAgents that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgents to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents">zero_ops_agents</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput">page_size_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentsProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `zero_ops_agents`<sup>Required</sup> <a name="zero_ops_agents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents"></a>

```python
zero_ops_agents: DataDatabricksZeroOpsAgentsZeroOpsAgentsList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a>

---

##### `page_size_input`<sup>Optional</sup> <a name="page_size_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput"></a>

```python
page_size_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | DataDatabricksZeroOpsAgentsProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `page_size`<sup>Required</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize"></a>

```python
page_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentsConfig <a name="DataDatabricksZeroOpsAgentsConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  page_size: typing.Union[int, float] = None,
  provider_config: DataDatabricksZeroOpsAgentsProviderConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `page_size`<sup>Optional</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize"></a>

```python
page_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentsProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgents <a name="DataDatabricksZeroOpsAgentsZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents(
  name: str,
  provider_config: DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#name \| DataDatabricksZeroOpsAgents#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#name | DataDatabricksZeroOpsAgents#name}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance(
  mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode">mode</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#mode \| DataDatabricksZeroOpsAgents#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode"></a>

```python
mode: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#mode | DataDatabricksZeroOpsAgents#mode}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs(
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScope <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope(
  exclude: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude] = None,
  include: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude">exclude</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#exclude \| DataDatabricksZeroOpsAgents#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include">include</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#include \| DataDatabricksZeroOpsAgents#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude"></a>

```python
exclude: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#exclude | DataDatabricksZeroOpsAgents#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include"></a>

```python
include: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#include | DataDatabricksZeroOpsAgents#include}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude(
  job_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude(
  all_accessible: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible = None,
  job_id: str = None,
  owner: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner = None,
  run_as: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs = None,
  schema: str = None,
  tag: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#all_accessible \| DataDatabricksZeroOpsAgents#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#owner \| DataDatabricksZeroOpsAgents#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#run_as \| DataDatabricksZeroOpsAgents#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema">schema</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#schema \| DataDatabricksZeroOpsAgents#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#tag \| DataDatabricksZeroOpsAgents#tag}. |

---

##### `all_accessible`<sup>Optional</sup> <a name="all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible"></a>

```python
all_accessible: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#all_accessible | DataDatabricksZeroOpsAgents#all_accessible}.

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner"></a>

```python
owner: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#owner | DataDatabricksZeroOpsAgents#owner}.

---

##### `run_as`<sup>Optional</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#run_as | DataDatabricksZeroOpsAgents#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema"></a>

```python
schema: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#schema | DataDatabricksZeroOpsAgents#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag"></a>

```python
tag: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#tag | DataDatabricksZeroOpsAgents#tag}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible(
  resource_types: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#key \| DataDatabricksZeroOpsAgents#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#value \| DataDatabricksZeroOpsAgents#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#key | DataDatabricksZeroOpsAgents#key}.

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#value | DataDatabricksZeroOpsAgents#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode">reset_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_mode` <a name="reset_mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode"></a>

```python
def reset_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgents]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig">reset_provider_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance">automatic_maintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime">create_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath">custom_instructions_path</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName">display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus">pause_status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime">update_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `automatic_maintenance`<sup>Required</sup> <a name="automatic_maintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance"></a>

```python
automatic_maintenance: DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a>

---

##### `create_time`<sup>Required</sup> <a name="create_time" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime"></a>

```python
create_time: str
```

- *Type:* str

---

##### `custom_instructions_path`<sup>Required</sup> <a name="custom_instructions_path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath"></a>

```python
custom_instructions_path: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

---

##### `pause_status`<sup>Required</sup> <a name="pause_status" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus"></a>

```python
pause_status: str
```

- *Type:* str

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope"></a>

```python
scope: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a>

---

##### `update_time`<sup>Required</sup> <a name="update_time" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime"></a>

```python
update_time: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentsZeroOpsAgents
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible">put_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner">put_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs">put_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag">put_tag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible">reset_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner">reset_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs">reset_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema">reset_schema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag">reset_tag</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_all_accessible` <a name="put_all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible"></a>

```python
def put_all_accessible(
  resource_types: typing.List[str] = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `put_owner` <a name="put_owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner"></a>

```python
def put_owner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

##### `put_run_as` <a name="put_run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs"></a>

```python
def put_run_as(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

##### `put_tag` <a name="put_tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag"></a>

```python
def put_tag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#key | DataDatabricksZeroOpsAgents#key}.

---

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

###### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#value | DataDatabricksZeroOpsAgents#value}.

---

##### `reset_all_accessible` <a name="reset_all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible"></a>

```python
def reset_all_accessible() -> None
```

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```

##### `reset_owner` <a name="reset_owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner"></a>

```python
def reset_owner() -> None
```

##### `reset_run_as` <a name="reset_run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs"></a>

```python
def reset_run_as() -> None
```

##### `reset_schema` <a name="reset_schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema"></a>

```python
def reset_schema() -> None
```

##### `reset_tag` <a name="reset_tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag"></a>

```python
def reset_tag() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput">all_accessible_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput">owner_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput">run_as_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput">schema_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput">tag_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema">schema</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `all_accessible`<sup>Required</sup> <a name="all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible"></a>

```python
all_accessible: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner"></a>

```python
owner: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag"></a>

```python
tag: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a>

---

##### `all_accessible_input`<sup>Optional</sup> <a name="all_accessible_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput"></a>

```python
all_accessible_input: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput"></a>

```python
owner_input: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `run_as_input`<sup>Optional</sup> <a name="run_as_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput"></a>

```python
run_as_input: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `schema_input`<sup>Optional</sup> <a name="schema_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput"></a>

```python
schema_input: str
```

- *Type:* str

---

##### `tag_input`<sup>Optional</sup> <a name="tag_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput"></a>

```python
tag_input: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema"></a>

```python
schema: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agents

dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude">put_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude">put_include</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude">reset_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude">reset_include</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_exclude` <a name="put_exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude"></a>

```python
def put_exclude(
  value: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]

---

##### `put_include` <a name="put_include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude"></a>

```python
def put_include(
  value: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]

---

##### `reset_exclude` <a name="reset_exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude"></a>

```python
def reset_exclude() -> None
```

##### `reset_include` <a name="reset_include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude"></a>

```python
def reset_include() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput">exclude_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput">include_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude"></a>

```python
exclude: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include"></a>

```python
include: DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a>

---

##### `exclude_input`<sup>Optional</sup> <a name="exclude_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput"></a>

```python
exclude_input: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>]

---

##### `include_input`<sup>Optional</sup> <a name="include_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput"></a>

```python
include_input: IResolvable | typing.List[DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentsZeroOpsAgentsScope
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a>

---




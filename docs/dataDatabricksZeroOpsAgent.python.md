# `dataDatabricksZeroOpsAgent` Submodule <a name="`dataDatabricksZeroOpsAgent` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgent <a name="DataDatabricksZeroOpsAgent" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent | databricks_zero_ops_agent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  provider_config: DataDatabricksZeroOpsAgentProviderConfig = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name \| DataDatabricksZeroOpsAgent#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config \| DataDatabricksZeroOpsAgent#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name | DataDatabricksZeroOpsAgent#name}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config | DataDatabricksZeroOpsAgent#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig">reset_provider_config</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id | DataDatabricksZeroOpsAgent#workspace_id}.

---

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatabricksZeroOpsAgent to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatabricksZeroOpsAgent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance">automatic_maintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime">create_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath">custom_instructions_path</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName">display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus">pause_status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime">update_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `automatic_maintenance`<sup>Required</sup> <a name="automatic_maintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance"></a>

```python
automatic_maintenance: DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a>

---

##### `create_time`<sup>Required</sup> <a name="create_time" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime"></a>

```python
create_time: str
```

- *Type:* str

---

##### `custom_instructions_path`<sup>Required</sup> <a name="custom_instructions_path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath"></a>

```python
custom_instructions_path: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

---

##### `pause_status`<sup>Required</sup> <a name="pause_status" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus"></a>

```python
pause_status: str
```

- *Type:* str

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope"></a>

```python
scope: DataDatabricksZeroOpsAgentScopeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a>

---

##### `update_time`<sup>Required</sup> <a name="update_time" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime"></a>

```python
update_time: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | DataDatabricksZeroOpsAgentProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance(
  mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode">mode</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode \| DataDatabricksZeroOpsAgent#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode"></a>

```python
mode: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode | DataDatabricksZeroOpsAgent#mode}.

---

### DataDatabricksZeroOpsAgentConfig <a name="DataDatabricksZeroOpsAgentConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  provider_config: DataDatabricksZeroOpsAgentProviderConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name \| DataDatabricksZeroOpsAgent#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config \| DataDatabricksZeroOpsAgent#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name | DataDatabricksZeroOpsAgent#name}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig"></a>

```python
provider_config: DataDatabricksZeroOpsAgentProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config | DataDatabricksZeroOpsAgent#provider_config}.

---

### DataDatabricksZeroOpsAgentProviderConfig <a name="DataDatabricksZeroOpsAgentProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id \| DataDatabricksZeroOpsAgent#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id | DataDatabricksZeroOpsAgent#workspace_id}.

---

### DataDatabricksZeroOpsAgentRunAs <a name="DataDatabricksZeroOpsAgentRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs(
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScope <a name="DataDatabricksZeroOpsAgentScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope(
  exclude: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeExclude] = None,
  include: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeInclude] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude">exclude</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude \| DataDatabricksZeroOpsAgent#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include">include</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include \| DataDatabricksZeroOpsAgent#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude"></a>

```python
exclude: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude | DataDatabricksZeroOpsAgent#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include"></a>

```python
include: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include | DataDatabricksZeroOpsAgent#include}.

---

### DataDatabricksZeroOpsAgentScopeExclude <a name="DataDatabricksZeroOpsAgentScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude(
  job_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

### DataDatabricksZeroOpsAgentScopeInclude <a name="DataDatabricksZeroOpsAgentScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude(
  all_accessible: DataDatabricksZeroOpsAgentScopeIncludeAllAccessible = None,
  job_id: str = None,
  owner: DataDatabricksZeroOpsAgentScopeIncludeOwner = None,
  run_as: DataDatabricksZeroOpsAgentScopeIncludeRunAs = None,
  schema: str = None,
  tag: DataDatabricksZeroOpsAgentScopeIncludeTag = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible \| DataDatabricksZeroOpsAgent#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId">job_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner \| DataDatabricksZeroOpsAgent#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as \| DataDatabricksZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema">schema</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema \| DataDatabricksZeroOpsAgent#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag \| DataDatabricksZeroOpsAgent#tag}. |

---

##### `all_accessible`<sup>Optional</sup> <a name="all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible"></a>

```python
all_accessible: DataDatabricksZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible | DataDatabricksZeroOpsAgent#all_accessible}.

---

##### `job_id`<sup>Optional</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner"></a>

```python
owner: DataDatabricksZeroOpsAgentScopeIncludeOwner
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner | DataDatabricksZeroOpsAgent#owner}.

---

##### `run_as`<sup>Optional</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentScopeIncludeRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as | DataDatabricksZeroOpsAgent#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema"></a>

```python
schema: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema | DataDatabricksZeroOpsAgent#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag"></a>

```python
tag: DataDatabricksZeroOpsAgentScopeIncludeTag
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag | DataDatabricksZeroOpsAgent#tag}.

---

### DataDatabricksZeroOpsAgentScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible(
  resource_types: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

### DataDatabricksZeroOpsAgentScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName">user_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName"></a>

```python
user_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeTag <a name="DataDatabricksZeroOpsAgentScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key \| DataDatabricksZeroOpsAgent#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value \| DataDatabricksZeroOpsAgent#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key | DataDatabricksZeroOpsAgent#key}.

---

##### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value | DataDatabricksZeroOpsAgent#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode">reset_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_mode` <a name="reset_mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode"></a>

```python
def reset_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentAutomaticMaintenance
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---


### DataDatabricksZeroOpsAgentRunAsOutputReference <a name="DataDatabricksZeroOpsAgentRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a>

---


### DataDatabricksZeroOpsAgentScopeExcludeList <a name="DataDatabricksZeroOpsAgentScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksZeroOpsAgentScopeExcludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]

---


### DataDatabricksZeroOpsAgentScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeExclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeList <a name="DataDatabricksZeroOpsAgentScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksZeroOpsAgentScopeIncludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]

---


### DataDatabricksZeroOpsAgentScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible">put_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner">put_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs">put_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag">put_tag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible">reset_all_accessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId">reset_job_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner">reset_owner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs">reset_run_as</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema">reset_schema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag">reset_tag</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_all_accessible` <a name="put_all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible"></a>

```python
def put_all_accessible(
  resource_types: typing.List[str] = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `put_owner` <a name="put_owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner"></a>

```python
def put_owner(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

##### `put_run_as` <a name="put_run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs"></a>

```python
def put_run_as(
  resource_types: typing.List[str] = None,
  service_principal_name: str = None,
  user_name: str = None
) -> None
```

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

###### `service_principal_name`<sup>Optional</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.servicePrincipalName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

###### `user_name`<sup>Optional</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.userName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

##### `put_tag` <a name="put_tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag"></a>

```python
def put_tag(
  key: str,
  resource_types: typing.List[str] = None,
  value: str = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key | DataDatabricksZeroOpsAgent#key}.

---

###### `resource_types`<sup>Optional</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.resourceTypes"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

###### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value | DataDatabricksZeroOpsAgent#value}.

---

##### `reset_all_accessible` <a name="reset_all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible"></a>

```python
def reset_all_accessible() -> None
```

##### `reset_job_id` <a name="reset_job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId"></a>

```python
def reset_job_id() -> None
```

##### `reset_owner` <a name="reset_owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner"></a>

```python
def reset_owner() -> None
```

##### `reset_run_as` <a name="reset_run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs"></a>

```python
def reset_run_as() -> None
```

##### `reset_schema` <a name="reset_schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema"></a>

```python
def reset_schema() -> None
```

##### `reset_tag` <a name="reset_tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag"></a>

```python
def reset_tag() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible">all_accessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs">run_as</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput">all_accessible_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput">job_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput">owner_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput">run_as_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput">schema_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput">tag_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId">job_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema">schema</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `all_accessible`<sup>Required</sup> <a name="all_accessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible"></a>

```python
all_accessible: DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner"></a>

```python
owner: DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a>

---

##### `run_as`<sup>Required</sup> <a name="run_as" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs"></a>

```python
run_as: DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag"></a>

```python
tag: DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a>

---

##### `all_accessible_input`<sup>Optional</sup> <a name="all_accessible_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput"></a>

```python
all_accessible_input: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `job_id_input`<sup>Optional</sup> <a name="job_id_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput"></a>

```python
job_id_input: str
```

- *Type:* str

---

##### `owner_input`<sup>Optional</sup> <a name="owner_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput"></a>

```python
owner_input: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---

##### `run_as_input`<sup>Optional</sup> <a name="run_as_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput"></a>

```python
run_as_input: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---

##### `schema_input`<sup>Optional</sup> <a name="schema_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput"></a>

```python
schema_input: str
```

- *Type:* str

---

##### `tag_input`<sup>Optional</sup> <a name="tag_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput"></a>

```python
tag_input: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---

##### `job_id`<sup>Required</sup> <a name="job_id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId"></a>

```python
job_id: str
```

- *Type:* str

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema"></a>

```python
schema: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeInclude
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeOwner
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName">reset_service_principal_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName">reset_user_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_service_principal_name` <a name="reset_service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```python
def reset_service_principal_name() -> None
```

##### `reset_user_name` <a name="reset_user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName"></a>

```python
def reset_user_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">service_principal_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput">user_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName">service_principal_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName">user_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name_input`<sup>Optional</sup> <a name="service_principal_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```python
service_principal_name_input: str
```

- *Type:* str

---

##### `user_name_input`<sup>Optional</sup> <a name="user_name_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```python
user_name_input: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `service_principal_name`<sup>Required</sup> <a name="service_principal_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```python
service_principal_name: str
```

- *Type:* str

---

##### `user_name`<sup>Required</sup> <a name="user_name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName"></a>

```python
user_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeRunAs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes">reset_resource_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_types` <a name="reset_resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes"></a>

```python
def reset_resource_types() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput">resource_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes">resource_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `resource_types_input`<sup>Optional</sup> <a name="resource_types_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```python
resource_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `resource_types`<sup>Required</sup> <a name="resource_types" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes"></a>

```python
resource_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksZeroOpsAgentScopeIncludeTag
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---


### DataDatabricksZeroOpsAgentScopeOutputReference <a name="DataDatabricksZeroOpsAgentScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_zero_ops_agent

dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude">put_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude">put_include</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude">reset_exclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude">reset_include</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_exclude` <a name="put_exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude"></a>

```python
def put_exclude(
  value: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeExclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]

---

##### `put_include` <a name="put_include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude"></a>

```python
def put_include(
  value: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeInclude]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]

---

##### `reset_exclude` <a name="reset_exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude"></a>

```python
def reset_exclude() -> None
```

##### `reset_include` <a name="reset_include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude"></a>

```python
def reset_include() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput">exclude_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput">include_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude"></a>

```python
exclude: DataDatabricksZeroOpsAgentScopeExcludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include"></a>

```python
include: DataDatabricksZeroOpsAgentScopeIncludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a>

---

##### `exclude_input`<sup>Optional</sup> <a name="exclude_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput"></a>

```python
exclude_input: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeExclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>]

---

##### `include_input`<sup>Optional</sup> <a name="include_input" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput"></a>

```python
include_input: IResolvable | typing.List[DataDatabricksZeroOpsAgentScopeInclude]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksZeroOpsAgentScope
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a>

---




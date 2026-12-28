# `dataDatabricksLakewatchContentLibraryRule` Submodule <a name="`dataDatabricksLakewatchContentLibraryRule` Submodule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksLakewatchContentLibraryRule <a name="DataDatabricksLakewatchContentLibraryRule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule | databricks_lakewatch_content_library_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule(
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
  provider_config: DataDatabricksLakewatchContentLibraryRuleProviderConfig = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name \| DataDatabricksLakewatchContentLibraryRule#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config \| DataDatabricksLakewatchContentLibraryRule#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name | DataDatabricksLakewatchContentLibraryRule#name}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config | DataDatabricksLakewatchContentLibraryRule#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig">put_provider_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig">reset_provider_config</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `put_provider_config` <a name="put_provider_config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig"></a>

```python
def put_provider_config(
  workspace_id: str = None
) -> None
```

###### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig.parameter.workspaceId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#workspace_id | DataDatabricksLakewatchContentLibraryRule#workspace_id}.

---

##### `reset_provider_config` <a name="reset_provider_config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig"></a>

```python
def reset_provider_config() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatabricksLakewatchContentLibraryRule to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatabricksLakewatchContentLibraryRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksLakewatchContentLibraryRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId">content_resource_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName">display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics">mitre_tactics</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds">mitre_technique_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques">mitre_techniques</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds">parser_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource">resource</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType">rule_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity">severity</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template">template</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput">provider_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `content_resource_id`<sup>Required</sup> <a name="content_resource_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId"></a>

```python
content_resource_id: str
```

- *Type:* str

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

---

##### `mitre_tactics`<sup>Required</sup> <a name="mitre_tactics" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics"></a>

```python
mitre_tactics: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `mitre_technique_ids`<sup>Required</sup> <a name="mitre_technique_ids" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds"></a>

```python
mitre_technique_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `mitre_techniques`<sup>Required</sup> <a name="mitre_techniques" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques"></a>

```python
mitre_techniques: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `parser_ids`<sup>Required</sup> <a name="parser_ids" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds"></a>

```python
parser_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `provider_config`<sup>Required</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig"></a>

```python
provider_config: DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a>

---

##### `resource`<sup>Required</sup> <a name="resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource"></a>

```python
resource: str
```

- *Type:* str

---

##### `rule_type`<sup>Required</sup> <a name="rule_type" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType"></a>

```python
rule_type: str
```

- *Type:* str

---

##### `severity`<sup>Required</sup> <a name="severity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity"></a>

```python
severity: str
```

- *Type:* str

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template"></a>

```python
template: DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `provider_config_input`<sup>Optional</sup> <a name="provider_config_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput"></a>

```python
provider_config_input: IResolvable | DataDatabricksLakewatchContentLibraryRuleProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksLakewatchContentLibraryRuleConfig <a name="DataDatabricksLakewatchContentLibraryRuleConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  provider_config: DataDatabricksLakewatchContentLibraryRuleProviderConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name \| DataDatabricksLakewatchContentLibraryRule#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig">provider_config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config \| DataDatabricksLakewatchContentLibraryRule#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name | DataDatabricksLakewatchContentLibraryRule#name}.

---

##### `provider_config`<sup>Optional</sup> <a name="provider_config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig"></a>

```python
provider_config: DataDatabricksLakewatchContentLibraryRuleProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config | DataDatabricksLakewatchContentLibraryRule#provider_config}.

---

### DataDatabricksLakewatchContentLibraryRuleProviderConfig <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig(
  workspace_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId">workspace_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#workspace_id \| DataDatabricksLakewatchContentLibraryRule#workspace_id}. |

---

##### `workspace_id`<sup>Optional</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#workspace_id | DataDatabricksLakewatchContentLibraryRule#workspace_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplate <a name="DataDatabricksLakewatchContentLibraryRuleTemplate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate()
```


### DataDatabricksLakewatchContentLibraryRuleTemplateBatch <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch(
  custom: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom = None,
  sql: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql = None,
  warehouse_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#custom \| DataDatabricksLakewatchContentLibraryRule#custom}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql">sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sql \| DataDatabricksLakewatchContentLibraryRule#sql}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId">warehouse_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id \| DataDatabricksLakewatchContentLibraryRule#warehouse_id}. |

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom"></a>

```python
custom: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#custom | DataDatabricksLakewatchContentLibraryRule#custom}.

---

##### `sql`<sup>Optional</sup> <a name="sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql"></a>

```python
sql: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sql | DataDatabricksLakewatchContentLibraryRule#sql}.

---

##### `warehouse_id`<sup>Optional</sup> <a name="warehouse_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId"></a>

```python
warehouse_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id | DataDatabricksLakewatchContentLibraryRule#warehouse_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom(
  notebook: str,
  options: typing.Mapping[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook">notebook</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#notebook \| DataDatabricksLakewatchContentLibraryRule#notebook}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options">options</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#options \| DataDatabricksLakewatchContentLibraryRule#options}. |

---

##### `notebook`<sup>Required</sup> <a name="notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook"></a>

```python
notebook: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#notebook | DataDatabricksLakewatchContentLibraryRule#notebook}.

---

##### `options`<sup>Optional</sup> <a name="options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options"></a>

```python
options: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#options | DataDatabricksLakewatchContentLibraryRule#options}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql(
  query: str,
  default_catalog_name: str = None,
  default_schema_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query">query</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#query \| DataDatabricksLakewatchContentLibraryRule#query}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName">default_catalog_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name \| DataDatabricksLakewatchContentLibraryRule#default_catalog_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName">default_schema_name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name \| DataDatabricksLakewatchContentLibraryRule#default_schema_name}. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query"></a>

```python
query: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#query | DataDatabricksLakewatchContentLibraryRule#query}.

---

##### `default_catalog_name`<sup>Optional</sup> <a name="default_catalog_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName"></a>

```python
default_catalog_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name | DataDatabricksLakewatchContentLibraryRule#default_catalog_name}.

---

##### `default_schema_name`<sup>Optional</sup> <a name="default_schema_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName"></a>

```python
default_schema_name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name | DataDatabricksLakewatchContentLibraryRule#default_schema_name}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateMitre <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre(
  sub_technique: str = None,
  sub_technique_id: str = None,
  tactic: str = None,
  taxonomy: str = None,
  technique: str = None,
  technique_id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique">sub_technique</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique \| DataDatabricksLakewatchContentLibraryRule#sub_technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId">sub_technique_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id \| DataDatabricksLakewatchContentLibraryRule#sub_technique_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic">tactic</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#tactic \| DataDatabricksLakewatchContentLibraryRule#tactic}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy">taxonomy</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#taxonomy \| DataDatabricksLakewatchContentLibraryRule#taxonomy}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique">technique</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique \| DataDatabricksLakewatchContentLibraryRule#technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId">technique_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique_id \| DataDatabricksLakewatchContentLibraryRule#technique_id}. |

---

##### `sub_technique`<sup>Optional</sup> <a name="sub_technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique"></a>

```python
sub_technique: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique | DataDatabricksLakewatchContentLibraryRule#sub_technique}.

---

##### `sub_technique_id`<sup>Optional</sup> <a name="sub_technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId"></a>

```python
sub_technique_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id | DataDatabricksLakewatchContentLibraryRule#sub_technique_id}.

---

##### `tactic`<sup>Optional</sup> <a name="tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic"></a>

```python
tactic: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#tactic | DataDatabricksLakewatchContentLibraryRule#tactic}.

---

##### `taxonomy`<sup>Optional</sup> <a name="taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy"></a>

```python
taxonomy: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#taxonomy | DataDatabricksLakewatchContentLibraryRule#taxonomy}.

---

##### `technique`<sup>Optional</sup> <a name="technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique"></a>

```python
technique: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique | DataDatabricksLakewatchContentLibraryRule#technique}.

---

##### `technique_id`<sup>Optional</sup> <a name="technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId"></a>

```python
technique_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique_id | DataDatabricksLakewatchContentLibraryRule#technique_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateOutput <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput(
  context: typing.Mapping[str] = None,
  default_context: bool | IResolvable = None,
  event_time_column: str = None,
  summary: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context">context</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#context \| DataDatabricksLakewatchContentLibraryRule#context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext">default_context</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_context \| DataDatabricksLakewatchContentLibraryRule#default_context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn">event_time_column</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#event_time_column \| DataDatabricksLakewatchContentLibraryRule#event_time_column}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary">summary</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#summary \| DataDatabricksLakewatchContentLibraryRule#summary}. |

---

##### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context"></a>

```python
context: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#context | DataDatabricksLakewatchContentLibraryRule#context}.

---

##### `default_context`<sup>Optional</sup> <a name="default_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext"></a>

```python
default_context: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_context | DataDatabricksLakewatchContentLibraryRule#default_context}.

---

##### `event_time_column`<sup>Optional</sup> <a name="event_time_column" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn"></a>

```python
event_time_column: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#event_time_column | DataDatabricksLakewatchContentLibraryRule#event_time_column}.

---

##### `summary`<sup>Optional</sup> <a name="summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary"></a>

```python
summary: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#summary | DataDatabricksLakewatchContentLibraryRule#summary}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateSchedule <a name="DataDatabricksLakewatchContentLibraryRuleTemplateSchedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule(
  at_least_every: str = None,
  cron_expression: str = None,
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery">at_least_every</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#at_least_every \| DataDatabricksLakewatchContentLibraryRule#at_least_every}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression">cron_expression</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#cron_expression \| DataDatabricksLakewatchContentLibraryRule#cron_expression}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#enabled \| DataDatabricksLakewatchContentLibraryRule#enabled}. |

---

##### `at_least_every`<sup>Optional</sup> <a name="at_least_every" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery"></a>

```python
at_least_every: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#at_least_every | DataDatabricksLakewatchContentLibraryRule#at_least_every}.

---

##### `cron_expression`<sup>Optional</sup> <a name="cron_expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression"></a>

```python
cron_expression: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#cron_expression | DataDatabricksLakewatchContentLibraryRule#cron_expression}.

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#enabled | DataDatabricksLakewatchContentLibraryRule#enabled}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreaming <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming(
  predicate: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate,
  source: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate">predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#predicate \| DataDatabricksLakewatchContentLibraryRule#predicate}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source">source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#source \| DataDatabricksLakewatchContentLibraryRule#source}. |

---

##### `predicate`<sup>Required</sup> <a name="predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate"></a>

```python
predicate: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#predicate | DataDatabricksLakewatchContentLibraryRule#predicate}.

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source"></a>

```python
source: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#source | DataDatabricksLakewatchContentLibraryRule#source}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate(
  expression: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression">expression</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#expression \| DataDatabricksLakewatchContentLibraryRule#expression}. |

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression"></a>

```python
expression: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#expression | DataDatabricksLakewatchContentLibraryRule#expression}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource(
  table: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table">table</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#table \| DataDatabricksLakewatchContentLibraryRule#table}. |

---

##### `table`<sup>Required</sup> <a name="table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table"></a>

```python
table: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#table | DataDatabricksLakewatchContentLibraryRule#table}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters()
```


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerange <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange(
  extend_lookback: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback">extend_lookback</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback \| DataDatabricksLakewatchContentLibraryRule#extend_lookback}. |

---

##### `extend_lookback`<sup>Optional</sup> <a name="extend_lookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback"></a>

```python
extend_lookback: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback | DataDatabricksLakewatchContentLibraryRule#extend_lookback}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId">reset_workspace_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_workspace_id` <a name="reset_workspace_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId"></a>

```python
def reset_workspace_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput">workspace_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId">workspace_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `workspace_id_input`<sup>Optional</sup> <a name="workspace_id_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput"></a>

```python
workspace_id_input: str
```

- *Type:* str

---

##### `workspace_id`<sup>Required</sup> <a name="workspace_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId"></a>

```python
workspace_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksLakewatchContentLibraryRuleProviderConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions">reset_options</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_options` <a name="reset_options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions"></a>

```python
def reset_options() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput">notebook_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput">options_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook">notebook</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options">options</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `notebook_input`<sup>Optional</sup> <a name="notebook_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput"></a>

```python
notebook_input: str
```

- *Type:* str

---

##### `options_input`<sup>Optional</sup> <a name="options_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput"></a>

```python
options_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `notebook`<sup>Required</sup> <a name="notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook"></a>

```python
notebook: str
```

- *Type:* str

---

##### `options`<sup>Required</sup> <a name="options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options"></a>

```python
options: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom">put_custom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql">put_sql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom">reset_custom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql">reset_sql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId">reset_warehouse_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_custom` <a name="put_custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom"></a>

```python
def put_custom(
  notebook: str,
  options: typing.Mapping[str] = None
) -> None
```

###### `notebook`<sup>Required</sup> <a name="notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom.parameter.notebook"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#notebook | DataDatabricksLakewatchContentLibraryRule#notebook}.

---

###### `options`<sup>Optional</sup> <a name="options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom.parameter.options"></a>

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#options | DataDatabricksLakewatchContentLibraryRule#options}.

---

##### `put_sql` <a name="put_sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql"></a>

```python
def put_sql(
  query: str,
  default_catalog_name: str = None,
  default_schema_name: str = None
) -> None
```

###### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql.parameter.query"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#query | DataDatabricksLakewatchContentLibraryRule#query}.

---

###### `default_catalog_name`<sup>Optional</sup> <a name="default_catalog_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql.parameter.defaultCatalogName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name | DataDatabricksLakewatchContentLibraryRule#default_catalog_name}.

---

###### `default_schema_name`<sup>Optional</sup> <a name="default_schema_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql.parameter.defaultSchemaName"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name | DataDatabricksLakewatchContentLibraryRule#default_schema_name}.

---

##### `reset_custom` <a name="reset_custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom"></a>

```python
def reset_custom() -> None
```

##### `reset_sql` <a name="reset_sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql"></a>

```python
def reset_sql() -> None
```

##### `reset_warehouse_id` <a name="reset_warehouse_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId"></a>

```python
def reset_warehouse_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql">sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput">custom_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput">sql_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput">warehouse_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId">warehouse_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom"></a>

```python
custom: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a>

---

##### `sql`<sup>Required</sup> <a name="sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql"></a>

```python
sql: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a>

---

##### `custom_input`<sup>Optional</sup> <a name="custom_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput"></a>

```python
custom_input: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---

##### `sql_input`<sup>Optional</sup> <a name="sql_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput"></a>

```python
sql_input: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---

##### `warehouse_id_input`<sup>Optional</sup> <a name="warehouse_id_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput"></a>

```python
warehouse_id_input: str
```

- *Type:* str

---

##### `warehouse_id`<sup>Required</sup> <a name="warehouse_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId"></a>

```python
warehouse_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateBatch
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName">reset_default_catalog_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName">reset_default_schema_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_default_catalog_name` <a name="reset_default_catalog_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName"></a>

```python
def reset_default_catalog_name() -> None
```

##### `reset_default_schema_name` <a name="reset_default_schema_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName"></a>

```python
def reset_default_schema_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput">default_catalog_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput">default_schema_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput">query_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName">default_catalog_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName">default_schema_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `default_catalog_name_input`<sup>Optional</sup> <a name="default_catalog_name_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput"></a>

```python
default_catalog_name_input: str
```

- *Type:* str

---

##### `default_schema_name_input`<sup>Optional</sup> <a name="default_schema_name_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput"></a>

```python
default_schema_name_input: str
```

- *Type:* str

---

##### `query_input`<sup>Optional</sup> <a name="query_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput"></a>

```python
query_input: str
```

- *Type:* str

---

##### `default_catalog_name`<sup>Required</sup> <a name="default_catalog_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName"></a>

```python
default_catalog_name: str
```

- *Type:* str

---

##### `default_schema_name`<sup>Required</sup> <a name="default_schema_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName"></a>

```python
default_schema_name: str
```

- *Type:* str

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreList <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreList" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksLakewatchContentLibraryRuleTemplateMitre]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>]

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique">reset_sub_technique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId">reset_sub_technique_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic">reset_tactic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy">reset_taxonomy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique">reset_technique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId">reset_technique_id</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_sub_technique` <a name="reset_sub_technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique"></a>

```python
def reset_sub_technique() -> None
```

##### `reset_sub_technique_id` <a name="reset_sub_technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId"></a>

```python
def reset_sub_technique_id() -> None
```

##### `reset_tactic` <a name="reset_tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic"></a>

```python
def reset_tactic() -> None
```

##### `reset_taxonomy` <a name="reset_taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy"></a>

```python
def reset_taxonomy() -> None
```

##### `reset_technique` <a name="reset_technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique"></a>

```python
def reset_technique() -> None
```

##### `reset_technique_id` <a name="reset_technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId"></a>

```python
def reset_technique_id() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput">sub_technique_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput">sub_technique_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput">tactic_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput">taxonomy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput">technique_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput">technique_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique">sub_technique</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId">sub_technique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic">tactic</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy">taxonomy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique">technique</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId">technique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `sub_technique_id_input`<sup>Optional</sup> <a name="sub_technique_id_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput"></a>

```python
sub_technique_id_input: str
```

- *Type:* str

---

##### `sub_technique_input`<sup>Optional</sup> <a name="sub_technique_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput"></a>

```python
sub_technique_input: str
```

- *Type:* str

---

##### `tactic_input`<sup>Optional</sup> <a name="tactic_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput"></a>

```python
tactic_input: str
```

- *Type:* str

---

##### `taxonomy_input`<sup>Optional</sup> <a name="taxonomy_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput"></a>

```python
taxonomy_input: str
```

- *Type:* str

---

##### `technique_id_input`<sup>Optional</sup> <a name="technique_id_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput"></a>

```python
technique_id_input: str
```

- *Type:* str

---

##### `technique_input`<sup>Optional</sup> <a name="technique_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput"></a>

```python
technique_input: str
```

- *Type:* str

---

##### `sub_technique`<sup>Required</sup> <a name="sub_technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique"></a>

```python
sub_technique: str
```

- *Type:* str

---

##### `sub_technique_id`<sup>Required</sup> <a name="sub_technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId"></a>

```python
sub_technique_id: str
```

- *Type:* str

---

##### `tactic`<sup>Required</sup> <a name="tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic"></a>

```python
tactic: str
```

- *Type:* str

---

##### `taxonomy`<sup>Required</sup> <a name="taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy"></a>

```python
taxonomy: str
```

- *Type:* str

---

##### `technique`<sup>Required</sup> <a name="technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique"></a>

```python
technique: str
```

- *Type:* str

---

##### `technique_id`<sup>Required</sup> <a name="technique_id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId"></a>

```python
technique_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateMitre
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext">reset_context</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext">reset_default_context</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn">reset_event_time_column</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary">reset_summary</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_context` <a name="reset_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext"></a>

```python
def reset_context() -> None
```

##### `reset_default_context` <a name="reset_default_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext"></a>

```python
def reset_default_context() -> None
```

##### `reset_event_time_column` <a name="reset_event_time_column" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn"></a>

```python
def reset_event_time_column() -> None
```

##### `reset_summary` <a name="reset_summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary"></a>

```python
def reset_summary() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput">context_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput">default_context_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput">event_time_column_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput">summary_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context">context</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext">default_context</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn">event_time_column</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary">summary</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `context_input`<sup>Optional</sup> <a name="context_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput"></a>

```python
context_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `default_context_input`<sup>Optional</sup> <a name="default_context_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput"></a>

```python
default_context_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `event_time_column_input`<sup>Optional</sup> <a name="event_time_column_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput"></a>

```python
event_time_column_input: str
```

- *Type:* str

---

##### `summary_input`<sup>Optional</sup> <a name="summary_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput"></a>

```python
summary_input: str
```

- *Type:* str

---

##### `context`<sup>Required</sup> <a name="context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context"></a>

```python
context: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `default_context`<sup>Required</sup> <a name="default_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext"></a>

```python
default_context: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `event_time_column`<sup>Required</sup> <a name="event_time_column" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn"></a>

```python
event_time_column: str
```

- *Type:* str

---

##### `summary`<sup>Required</sup> <a name="summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary"></a>

```python
summary: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateOutput
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations">annotations</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch">batch</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName">catalog_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category">category</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication">deduplication</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow">deduplication_time_window</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity">fidelity</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre">mitre</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective">objective</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output">output</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references">references</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook">runbook</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule">schedule</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName">schema_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming">streaming</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime">suppress_until_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters">table_parameters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange">timerange</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `annotations`<sup>Required</sup> <a name="annotations" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations"></a>

```python
annotations: StringMap
```

- *Type:* cdktn.StringMap

---

##### `batch`<sup>Required</sup> <a name="batch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch"></a>

```python
batch: DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a>

---

##### `catalog_name`<sup>Required</sup> <a name="catalog_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName"></a>

```python
catalog_name: str
```

- *Type:* str

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category"></a>

```python
category: str
```

- *Type:* str

---

##### `deduplication`<sup>Required</sup> <a name="deduplication" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication"></a>

```python
deduplication: str
```

- *Type:* str

---

##### `deduplication_time_window`<sup>Required</sup> <a name="deduplication_time_window" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow"></a>

```python
deduplication_time_window: str
```

- *Type:* str

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `fidelity`<sup>Required</sup> <a name="fidelity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity"></a>

```python
fidelity: str
```

- *Type:* str

---

##### `mitre`<sup>Required</sup> <a name="mitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre"></a>

```python
mitre: DataDatabricksLakewatchContentLibraryRuleTemplateMitreList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a>

---

##### `objective`<sup>Required</sup> <a name="objective" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective"></a>

```python
objective: str
```

- *Type:* str

---

##### `output`<sup>Required</sup> <a name="output" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output"></a>

```python
output: DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a>

---

##### `references`<sup>Required</sup> <a name="references" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references"></a>

```python
references: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `runbook`<sup>Required</sup> <a name="runbook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook"></a>

```python
runbook: str
```

- *Type:* str

---

##### `schedule`<sup>Required</sup> <a name="schedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule"></a>

```python
schedule: DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a>

---

##### `schema_name`<sup>Required</sup> <a name="schema_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName"></a>

```python
schema_name: str
```

- *Type:* str

---

##### `streaming`<sup>Required</sup> <a name="streaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming"></a>

```python
streaming: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a>

---

##### `suppress_until_time`<sup>Required</sup> <a name="suppress_until_time" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime"></a>

```python
suppress_until_time: str
```

- *Type:* str

---

##### `table_parameters`<sup>Required</sup> <a name="table_parameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters"></a>

```python
table_parameters: DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a>

---

##### `timerange`<sup>Required</sup> <a name="timerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange"></a>

```python
timerange: DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplate
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery">reset_at_least_every</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression">reset_cron_expression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_at_least_every` <a name="reset_at_least_every" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery"></a>

```python
def reset_at_least_every() -> None
```

##### `reset_cron_expression` <a name="reset_cron_expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression"></a>

```python
def reset_cron_expression() -> None
```

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled"></a>

```python
def reset_enabled() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput">at_least_every_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput">cron_expression_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery">at_least_every</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression">cron_expression</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `at_least_every_input`<sup>Optional</sup> <a name="at_least_every_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput"></a>

```python
at_least_every_input: str
```

- *Type:* str

---

##### `cron_expression_input`<sup>Optional</sup> <a name="cron_expression_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput"></a>

```python
cron_expression_input: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `at_least_every`<sup>Required</sup> <a name="at_least_every" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery"></a>

```python
at_least_every: str
```

- *Type:* str

---

##### `cron_expression`<sup>Required</sup> <a name="cron_expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression"></a>

```python
cron_expression: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateSchedule
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate">put_predicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource">put_source</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_predicate` <a name="put_predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate"></a>

```python
def put_predicate(
  expression: str
) -> None
```

###### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate.parameter.expression"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#expression | DataDatabricksLakewatchContentLibraryRule#expression}.

---

##### `put_source` <a name="put_source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource"></a>

```python
def put_source(
  table: str
) -> None
```

###### `table`<sup>Required</sup> <a name="table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource.parameter.table"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#table | DataDatabricksLakewatchContentLibraryRule#table}.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate">predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source">source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput">predicate_input</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput">source_input</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `predicate`<sup>Required</sup> <a name="predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate"></a>

```python
predicate: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a>

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source"></a>

```python
source: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a>

---

##### `predicate_input`<sup>Optional</sup> <a name="predicate_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput"></a>

```python
predicate_input: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---

##### `source_input`<sup>Optional</sup> <a name="source_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput"></a>

```python
source_input: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateStreaming
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput">expression_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression">expression</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `expression_input`<sup>Optional</sup> <a name="expression_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput"></a>

```python
expression_input: str
```

- *Type:* str

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression"></a>

```python
expression: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput">table_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table">table</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `table_input`<sup>Optional</sup> <a name="table_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput"></a>

```python
table_input: str
```

- *Type:* str

---

##### `table`<sup>Required</sup> <a name="table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table"></a>

```python
table: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get">get</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get"></a>

```python
def get(
  key: str
) -> DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get.parameter.key"></a>

- *Type:* str

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_key: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey">complex_object_key</a></code> | <code>str</code> | the key of this item in the map. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_key`<sup>Required</sup> <a name="complex_object_key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* str

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName">display_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds">parser_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display_name`<sup>Required</sup> <a name="display_name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName"></a>

```python
display_name: str
```

- *Type:* str

---

##### `parser_ids`<sup>Required</sup> <a name="parser_ids" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds"></a>

```python
parser_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_lakewatch_content_library_rule

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback">reset_extend_lookback</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_extend_lookback` <a name="reset_extend_lookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback"></a>

```python
def reset_extend_lookback() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput">extend_lookback_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback">extend_lookback</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `extend_lookback_input`<sup>Optional</sup> <a name="extend_lookback_input" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput"></a>

```python
extend_lookback_input: str
```

- *Type:* str

---

##### `extend_lookback`<sup>Required</sup> <a name="extend_lookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback"></a>

```python
extend_lookback: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksLakewatchContentLibraryRuleTemplateTimerange
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a>

---




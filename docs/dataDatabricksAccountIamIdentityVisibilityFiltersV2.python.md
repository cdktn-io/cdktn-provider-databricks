# `dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2 <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2 | databricks_account_iam_identity_visibility_filters_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2(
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
  page_size: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.parent"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent | DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}.

---

##### `page_size`<sup>Optional</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.pageSize"></a>

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size | DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize">reset_page_size</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_page_size` <a name="reset_page_size" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize"></a>

```python
def reset_page_size() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataDatabricksAccountIamIdentityVisibilityFiltersV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters">identity_visibility_filters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput">page_size_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput">parent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent">parent</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `identity_visibility_filters`<sup>Required</sup> <a name="identity_visibility_filters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters"></a>

```python
identity_visibility_filters: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a>

---

##### `page_size_input`<sup>Optional</sup> <a name="page_size_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput"></a>

```python
page_size_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `parent_input`<sup>Optional</sup> <a name="parent_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput"></a>

```python
parent_input: str
```

- *Type:* str

---

##### `page_size`<sup>Required</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize"></a>

```python
page_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent"></a>

```python
parent: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  parent: str,
  page_size: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent">parent</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize">page_size</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent"></a>

```python
parent: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent | DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}.

---

##### `page_size`<sup>Optional</sup> <a name="page_size" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize"></a>

```python
page_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size | DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters(
  name: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name | DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact(
  external_id: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId">external_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}. |

---

##### `external_id`<sup>Required</sup> <a name="external_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId"></a>

```python
external_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix(
  display_name_prefix: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix">display_name_prefix</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}. |

---

##### `display_name_prefix`<sup>Required</sup> <a name="display_name_prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix"></a>

```python
display_name_prefix: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex(
  display_name_regex: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex">display_name_regex</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}. |

---

##### `display_name_regex`<sup>Required</sup> <a name="display_name_regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex"></a>

```python
display_name_regex: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput">external_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId">external_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `external_id_input`<sup>Optional</sup> <a name="external_id_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput"></a>

```python
external_id_input: str
```

- *Type:* str

---

##### `external_id`<sup>Required</sup> <a name="external_id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId"></a>

```python
external_id: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>]

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType">principal_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact"></a>

```python
exact: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a>

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix"></a>

```python
prefix: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a>

---

##### `principal_type`<sup>Required</sup> <a name="principal_type" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType"></a>

```python
principal_type: str
```

- *Type:* str

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex"></a>

```python
regex: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput">display_name_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix">display_name_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display_name_prefix_input`<sup>Optional</sup> <a name="display_name_prefix_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput"></a>

```python
display_name_prefix_input: str
```

- *Type:* str

---

##### `display_name_prefix`<sup>Required</sup> <a name="display_name_prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix"></a>

```python
display_name_prefix: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer"></a>

```python
from cdktn_provider_databricks import data_databricks_account_iam_identity_visibility_filters_v2

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput">display_name_regex_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex">display_name_regex</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `display_name_regex_input`<sup>Optional</sup> <a name="display_name_regex_input" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput"></a>

```python
display_name_regex_input: str
```

- *Type:* str

---

##### `display_name_regex`<sup>Required</sup> <a name="display_name_regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex"></a>

```python
display_name_regex: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue"></a>

```python
internal_value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a>

---




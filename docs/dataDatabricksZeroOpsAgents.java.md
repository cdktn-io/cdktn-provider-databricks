# `dataDatabricksZeroOpsAgents` Submodule <a name="`dataDatabricksZeroOpsAgents` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgents <a name="DataDatabricksZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents | databricks_zero_ops_agents}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgents;

DataDatabricksZeroOpsAgents.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .pageSize(java.lang.Number)
//  .providerConfig(DataDatabricksZeroOpsAgentsProviderConfig)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.pageSize">pageSize</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `pageSize`<sup>Optional</sup> <a name="pageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.pageSize"></a>

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize">resetPageSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig"></a>

```java
public void putProviderConfig(DataDatabricksZeroOpsAgentsProviderConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `resetPageSize` <a name="resetPageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize"></a>

```java
public void resetPageSize()
```

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig"></a>

```java
public void resetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgents;

DataDatabricksZeroOpsAgents.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgents;

DataDatabricksZeroOpsAgents.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgents;

DataDatabricksZeroOpsAgents.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgents;

DataDatabricksZeroOpsAgents.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataDatabricksZeroOpsAgents.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataDatabricksZeroOpsAgents to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataDatabricksZeroOpsAgents that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgents to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents">zeroOpsAgents</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput">pageSizeInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput">providerConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize">pageSize</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentsProviderConfigOutputReference getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `zeroOpsAgents`<sup>Required</sup> <a name="zeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsList getZeroOpsAgents();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a>

---

##### `pageSizeInput`<sup>Optional</sup> <a name="pageSizeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput"></a>

```java
public java.lang.Number getPageSizeInput();
```

- *Type:* java.lang.Number

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsProviderConfig getProviderConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `pageSize`<sup>Required</sup> <a name="pageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize"></a>

```java
public java.lang.Number getPageSize();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentsConfig <a name="DataDatabricksZeroOpsAgentsConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsConfig;

DataDatabricksZeroOpsAgentsConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .pageSize(java.lang.Number)
//  .providerConfig(DataDatabricksZeroOpsAgentsProviderConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize">pageSize</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `pageSize`<sup>Optional</sup> <a name="pageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize"></a>

```java
public java.lang.Number getPageSize();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentsProviderConfig getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsProviderConfig;

DataDatabricksZeroOpsAgentsProviderConfig.builder()
//  .workspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgents <a name="DataDatabricksZeroOpsAgentsZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgents;

DataDatabricksZeroOpsAgentsZeroOpsAgents.builder()
    .name(java.lang.String)
//  .providerConfig(DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#name \| DataDatabricksZeroOpsAgents#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#name | DataDatabricksZeroOpsAgents#name}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance;

DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.builder()
//  .mode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode">mode</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#mode \| DataDatabricksZeroOpsAgents#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#mode | DataDatabricksZeroOpsAgents#mode}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig;

DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.builder()
//  .workspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs;

DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.builder()
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScope <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.builder()
//  .exclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude>)
//  .include(IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude">exclude</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#exclude \| DataDatabricksZeroOpsAgents#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include">include</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#include \| DataDatabricksZeroOpsAgents#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude> getExclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#exclude | DataDatabricksZeroOpsAgents#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude> getInclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#include | DataDatabricksZeroOpsAgents#include}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.builder()
//  .jobId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.builder()
//  .allAccessible(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible)
//  .jobId(java.lang.String)
//  .owner(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner)
//  .runAs(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs)
//  .schema(java.lang.String)
//  .tag(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#all_accessible \| DataDatabricksZeroOpsAgents#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#owner \| DataDatabricksZeroOpsAgents#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#run_as \| DataDatabricksZeroOpsAgents#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema">schema</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#schema \| DataDatabricksZeroOpsAgents#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#tag \| DataDatabricksZeroOpsAgents#tag}. |

---

##### `allAccessible`<sup>Optional</sup> <a name="allAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#all_accessible | DataDatabricksZeroOpsAgents#all_accessible}.

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#owner | DataDatabricksZeroOpsAgents#owner}.

---

##### `runAs`<sup>Optional</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#run_as | DataDatabricksZeroOpsAgents#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#schema | DataDatabricksZeroOpsAgents#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#tag | DataDatabricksZeroOpsAgents#tag}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag;

DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.builder()
    .key(java.lang.String)
//  .resourceTypes(java.util.List<java.lang.String>)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#key \| DataDatabricksZeroOpsAgents#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#value \| DataDatabricksZeroOpsAgents#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#key | DataDatabricksZeroOpsAgents#key}.

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agents#value | DataDatabricksZeroOpsAgents#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference;

new DataDatabricksZeroOpsAgentsProviderConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```java
public void resetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```java
public java.lang.String getWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsProviderConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode"></a>

```java
public void resetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgents> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig"></a>

```java
public void putProviderConfig(DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig"></a>

```java
public void resetProviderConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance">automaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime">createTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath">customInstructionsPath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName">displayName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus">pauseStatus</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime">updateTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput">providerConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `automaticMaintenance`<sup>Required</sup> <a name="automaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference getAutomaticMaintenance();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a>

---

##### `createTime`<sup>Required</sup> <a name="createTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime"></a>

```java
public java.lang.String getCreateTime();
```

- *Type:* java.lang.String

---

##### `customInstructionsPath`<sup>Required</sup> <a name="customInstructionsPath" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath"></a>

```java
public java.lang.String getCustomInstructionsPath();
```

- *Type:* java.lang.String

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName"></a>

```java
public java.lang.String getDisplayName();
```

- *Type:* java.lang.String

---

##### `pauseStatus`<sup>Required</sup> <a name="pauseStatus" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus"></a>

```java
public java.lang.String getPauseStatus();
```

- *Type:* java.lang.String

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference getScope();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a>

---

##### `updateTime`<sup>Required</sup> <a name="updateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime"></a>

```java
public java.lang.String getUpdateTime();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig getProviderConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgents getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```java
public void resetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```java
public java.lang.String getWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible">putAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner">putOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs">putRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag">putTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible">resetAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner">resetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs">resetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema">resetSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag">resetTag</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAllAccessible` <a name="putAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible"></a>

```java
public void putAllAccessible(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `putOwner` <a name="putOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner"></a>

```java
public void putOwner(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `putRunAs` <a name="putRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs"></a>

```java
public void putRunAs(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `putTag` <a name="putTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag"></a>

```java
public void putTag(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `resetAllAccessible` <a name="resetAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible"></a>

```java
public void resetAllAccessible()
```

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```

##### `resetOwner` <a name="resetOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner"></a>

```java
public void resetOwner()
```

##### `resetRunAs` <a name="resetRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs"></a>

```java
public void resetRunAs()
```

##### `resetSchema` <a name="resetSchema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema"></a>

```java
public void resetSchema()
```

##### `resetTag` <a name="resetTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag"></a>

```java
public void resetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput">allAccessibleInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput">ownerInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput">runAsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput">schemaInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput">tagInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema">schema</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `allAccessible`<sup>Required</sup> <a name="allAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a>

---

##### `allAccessibleInput`<sup>Optional</sup> <a name="allAccessibleInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible getAllAccessibleInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `ownerInput`<sup>Optional</sup> <a name="ownerInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner getOwnerInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `runAsInput`<sup>Optional</sup> <a name="runAsInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs getRunAsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `schemaInput`<sup>Optional</sup> <a name="schemaInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput"></a>

```java
public java.lang.String getSchemaInput();
```

- *Type:* java.lang.String

---

##### `tagInput`<sup>Optional</sup> <a name="tagInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag getTagInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude">putExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude">putInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude">resetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude">resetInclude</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExclude` <a name="putExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude"></a>

```java
public void putExclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>>

---

##### `putInclude` <a name="putInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude"></a>

```java
public void putInclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>>

---

##### `resetExclude` <a name="resetExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude"></a>

```java
public void resetExclude()
```

##### `resetInclude` <a name="resetInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude"></a>

```java
public void resetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput">excludeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput">includeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList getExclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList getInclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a>

---

##### `excludeInput`<sup>Optional</sup> <a name="excludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude> getExcludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>>

---

##### `includeInput`<sup>Optional</sup> <a name="includeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude> getIncludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScope getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a>

---




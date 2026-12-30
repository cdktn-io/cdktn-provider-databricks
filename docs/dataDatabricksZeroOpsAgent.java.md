# `dataDatabricksZeroOpsAgent` Submodule <a name="`dataDatabricksZeroOpsAgent` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgent <a name="DataDatabricksZeroOpsAgent" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent | databricks_zero_ops_agent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgent;

DataDatabricksZeroOpsAgent.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .providerConfig(DataDatabricksZeroOpsAgentProviderConfig)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name \| DataDatabricksZeroOpsAgent#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config \| DataDatabricksZeroOpsAgent#provider_config}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name | DataDatabricksZeroOpsAgent#name}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config | DataDatabricksZeroOpsAgent#provider_config}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig"></a>

```java
public void putProviderConfig(DataDatabricksZeroOpsAgentProviderConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig"></a>

```java
public void resetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgent;

DataDatabricksZeroOpsAgent.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgent;

DataDatabricksZeroOpsAgent.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgent;

DataDatabricksZeroOpsAgent.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgent;

DataDatabricksZeroOpsAgent.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataDatabricksZeroOpsAgent.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataDatabricksZeroOpsAgent to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataDatabricksZeroOpsAgent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance">automaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime">createTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath">customInstructionsPath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName">displayName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus">pauseStatus</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime">updateTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput">providerConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `automaticMaintenance`<sup>Required</sup> <a name="automaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance"></a>

```java
public DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference getAutomaticMaintenance();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a>

---

##### `createTime`<sup>Required</sup> <a name="createTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime"></a>

```java
public java.lang.String getCreateTime();
```

- *Type:* java.lang.String

---

##### `customInstructionsPath`<sup>Required</sup> <a name="customInstructionsPath" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath"></a>

```java
public java.lang.String getCustomInstructionsPath();
```

- *Type:* java.lang.String

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName"></a>

```java
public java.lang.String getDisplayName();
```

- *Type:* java.lang.String

---

##### `pauseStatus`<sup>Required</sup> <a name="pauseStatus" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus"></a>

```java
public java.lang.String getPauseStatus();
```

- *Type:* java.lang.String

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentProviderConfigOutputReference getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope"></a>

```java
public DataDatabricksZeroOpsAgentScopeOutputReference getScope();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a>

---

##### `updateTime`<sup>Required</sup> <a name="updateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime"></a>

```java
public java.lang.String getUpdateTime();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentProviderConfig getProviderConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentAutomaticMaintenance;

DataDatabricksZeroOpsAgentAutomaticMaintenance.builder()
//  .mode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode">mode</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode \| DataDatabricksZeroOpsAgent#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode | DataDatabricksZeroOpsAgent#mode}.

---

### DataDatabricksZeroOpsAgentConfig <a name="DataDatabricksZeroOpsAgentConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentConfig;

DataDatabricksZeroOpsAgentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .providerConfig(DataDatabricksZeroOpsAgentProviderConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name \| DataDatabricksZeroOpsAgent#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config \| DataDatabricksZeroOpsAgent#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name | DataDatabricksZeroOpsAgent#name}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig"></a>

```java
public DataDatabricksZeroOpsAgentProviderConfig getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config | DataDatabricksZeroOpsAgent#provider_config}.

---

### DataDatabricksZeroOpsAgentProviderConfig <a name="DataDatabricksZeroOpsAgentProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentProviderConfig;

DataDatabricksZeroOpsAgentProviderConfig.builder()
//  .workspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id \| DataDatabricksZeroOpsAgent#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id | DataDatabricksZeroOpsAgent#workspace_id}.

---

### DataDatabricksZeroOpsAgentRunAs <a name="DataDatabricksZeroOpsAgentRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentRunAs;

DataDatabricksZeroOpsAgentRunAs.builder()
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScope <a name="DataDatabricksZeroOpsAgentScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScope;

DataDatabricksZeroOpsAgentScope.builder()
//  .exclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeExclude>)
//  .include(IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeInclude>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude">exclude</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude \| DataDatabricksZeroOpsAgent#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include">include</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include \| DataDatabricksZeroOpsAgent#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeExclude> getExclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude | DataDatabricksZeroOpsAgent#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeInclude> getInclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include | DataDatabricksZeroOpsAgent#include}.

---

### DataDatabricksZeroOpsAgentScopeExclude <a name="DataDatabricksZeroOpsAgentScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeExclude;

DataDatabricksZeroOpsAgentScopeExclude.builder()
//  .jobId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

### DataDatabricksZeroOpsAgentScopeInclude <a name="DataDatabricksZeroOpsAgentScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeInclude;

DataDatabricksZeroOpsAgentScopeInclude.builder()
//  .allAccessible(DataDatabricksZeroOpsAgentScopeIncludeAllAccessible)
//  .jobId(java.lang.String)
//  .owner(DataDatabricksZeroOpsAgentScopeIncludeOwner)
//  .runAs(DataDatabricksZeroOpsAgentScopeIncludeRunAs)
//  .schema(java.lang.String)
//  .tag(DataDatabricksZeroOpsAgentScopeIncludeTag)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible \| DataDatabricksZeroOpsAgent#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner \| DataDatabricksZeroOpsAgent#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as \| DataDatabricksZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema">schema</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema \| DataDatabricksZeroOpsAgent#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag \| DataDatabricksZeroOpsAgent#tag}. |

---

##### `allAccessible`<sup>Optional</sup> <a name="allAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeAllAccessible getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible | DataDatabricksZeroOpsAgent#all_accessible}.

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeOwner getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner | DataDatabricksZeroOpsAgent#owner}.

---

##### `runAs`<sup>Optional</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeRunAs getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as | DataDatabricksZeroOpsAgent#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema | DataDatabricksZeroOpsAgent#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeTag getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag | DataDatabricksZeroOpsAgent#tag}.

---

### DataDatabricksZeroOpsAgentScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible;

DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

### DataDatabricksZeroOpsAgentScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeOwner;

DataDatabricksZeroOpsAgentScopeIncludeOwner.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeRunAs;

DataDatabricksZeroOpsAgentScopeIncludeRunAs.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeTag <a name="DataDatabricksZeroOpsAgentScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeTag;

DataDatabricksZeroOpsAgentScopeIncludeTag.builder()
    .key(java.lang.String)
//  .resourceTypes(java.util.List<java.lang.String>)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key \| DataDatabricksZeroOpsAgent#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value \| DataDatabricksZeroOpsAgent#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key | DataDatabricksZeroOpsAgent#key}.

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value | DataDatabricksZeroOpsAgent#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference;

new DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode"></a>

```java
public void resetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentAutomaticMaintenance getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentProviderConfigOutputReference;

new DataDatabricksZeroOpsAgentProviderConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId"></a>

```java
public void resetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput"></a>

```java
public java.lang.String getWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentProviderConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---


### DataDatabricksZeroOpsAgentRunAsOutputReference <a name="DataDatabricksZeroOpsAgentRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentRunAsOutputReference;

new DataDatabricksZeroOpsAgentRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentRunAs getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a>

---


### DataDatabricksZeroOpsAgentScopeExcludeList <a name="DataDatabricksZeroOpsAgentScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeExcludeList;

new DataDatabricksZeroOpsAgentScopeExcludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get"></a>

```java
public DataDatabricksZeroOpsAgentScopeExcludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeExclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>>

---


### DataDatabricksZeroOpsAgentScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference;

new DataDatabricksZeroOpsAgentScopeExcludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeExclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference;

new DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeAllAccessible getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeList <a name="DataDatabricksZeroOpsAgentScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeList;

new DataDatabricksZeroOpsAgentScopeIncludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeInclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>>

---


### DataDatabricksZeroOpsAgentScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference;

new DataDatabricksZeroOpsAgentScopeIncludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible">putAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner">putOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs">putRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag">putTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible">resetAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner">resetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs">resetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema">resetSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag">resetTag</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAllAccessible` <a name="putAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible"></a>

```java
public void putAllAccessible(DataDatabricksZeroOpsAgentScopeIncludeAllAccessible value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `putOwner` <a name="putOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner"></a>

```java
public void putOwner(DataDatabricksZeroOpsAgentScopeIncludeOwner value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---

##### `putRunAs` <a name="putRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs"></a>

```java
public void putRunAs(DataDatabricksZeroOpsAgentScopeIncludeRunAs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---

##### `putTag` <a name="putTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag"></a>

```java
public void putTag(DataDatabricksZeroOpsAgentScopeIncludeTag value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---

##### `resetAllAccessible` <a name="resetAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible"></a>

```java
public void resetAllAccessible()
```

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```

##### `resetOwner` <a name="resetOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner"></a>

```java
public void resetOwner()
```

##### `resetRunAs` <a name="resetRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs"></a>

```java
public void resetRunAs()
```

##### `resetSchema` <a name="resetSchema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema"></a>

```java
public void resetSchema()
```

##### `resetTag` <a name="resetTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag"></a>

```java
public void resetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput">allAccessibleInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput">ownerInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput">runAsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput">schemaInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput">tagInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema">schema</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `allAccessible`<sup>Required</sup> <a name="allAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a>

---

##### `allAccessibleInput`<sup>Optional</sup> <a name="allAccessibleInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeAllAccessible getAllAccessibleInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `ownerInput`<sup>Optional</sup> <a name="ownerInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeOwner getOwnerInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---

##### `runAsInput`<sup>Optional</sup> <a name="runAsInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeRunAs getRunAsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---

##### `schemaInput`<sup>Optional</sup> <a name="schemaInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput"></a>

```java
public java.lang.String getSchemaInput();
```

- *Type:* java.lang.String

---

##### `tagInput`<sup>Optional</sup> <a name="tagInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeTag getTagInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeInclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference;

new DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeOwner getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference;

new DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeRunAs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---


### DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference;

new DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue"></a>

```java
public IResolvable|DataDatabricksZeroOpsAgentScopeIncludeTag getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---


### DataDatabricksZeroOpsAgentScopeOutputReference <a name="DataDatabricksZeroOpsAgentScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.data_databricks_zero_ops_agent.DataDatabricksZeroOpsAgentScopeOutputReference;

new DataDatabricksZeroOpsAgentScopeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude">putExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude">putInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude">resetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude">resetInclude</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExclude` <a name="putExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude"></a>

```java
public void putExclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeExclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>>

---

##### `putInclude` <a name="putInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude"></a>

```java
public void putInclude(IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeInclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>>

---

##### `resetExclude` <a name="resetExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude"></a>

```java
public void resetExclude()
```

##### `resetInclude` <a name="resetInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude"></a>

```java
public void resetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput">excludeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput">includeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude"></a>

```java
public DataDatabricksZeroOpsAgentScopeExcludeList getExclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include"></a>

```java
public DataDatabricksZeroOpsAgentScopeIncludeList getInclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a>

---

##### `excludeInput`<sup>Optional</sup> <a name="excludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeExclude> getExcludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude">DataDatabricksZeroOpsAgentScopeExclude</a>>

---

##### `includeInput`<sup>Optional</sup> <a name="includeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput"></a>

```java
public IResolvable|java.util.List<DataDatabricksZeroOpsAgentScopeInclude> getIncludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude">DataDatabricksZeroOpsAgentScopeInclude</a>>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue"></a>

```java
public DataDatabricksZeroOpsAgentScope getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a>

---




# `zeroOpsAgent` Submodule <a name="`zeroOpsAgent` Submodule" id="@cdktn/provider-databricks.zeroOpsAgent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgent <a name="ZeroOpsAgent" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent | databricks_zero_ops_agent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgent;

ZeroOpsAgent.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .displayName(java.lang.String)
//  .automaticMaintenance(ZeroOpsAgentAutomaticMaintenance)
//  .customInstructionsPath(java.lang.String)
//  .description(java.lang.String)
//  .pauseStatus(java.lang.String)
//  .providerConfig(ZeroOpsAgentProviderConfig)
//  .runAs(ZeroOpsAgentRunAs)
//  .scope(ZeroOpsAgentScope)
//  .zeroOpsAgentId(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.displayName">displayName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name \| ZeroOpsAgent#display_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.automaticMaintenance">automaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance \| ZeroOpsAgent#automatic_maintenance}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.customInstructionsPath">customInstructionsPath</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path \| ZeroOpsAgent#custom_instructions_path}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.description">description</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description \| ZeroOpsAgent#description}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.pauseStatus">pauseStatus</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status \| ZeroOpsAgent#pause_status}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config \| ZeroOpsAgent#provider_config}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope \| ZeroOpsAgent#scope}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.zeroOpsAgentId">zeroOpsAgentId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id \| ZeroOpsAgent#zero_ops_agent_id}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.displayName"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name | ZeroOpsAgent#display_name}.

---

##### `automaticMaintenance`<sup>Optional</sup> <a name="automaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.automaticMaintenance"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance | ZeroOpsAgent#automatic_maintenance}.

---

##### `customInstructionsPath`<sup>Optional</sup> <a name="customInstructionsPath" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.customInstructionsPath"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path | ZeroOpsAgent#custom_instructions_path}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.description"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description | ZeroOpsAgent#description}.

---

##### `pauseStatus`<sup>Optional</sup> <a name="pauseStatus" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.pauseStatus"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status | ZeroOpsAgent#pause_status}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.providerConfig"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config | ZeroOpsAgent#provider_config}.

---

##### `runAs`<sup>Optional</sup> <a name="runAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.runAs"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope | ZeroOpsAgent#scope}.

---

##### `zeroOpsAgentId`<sup>Optional</sup> <a name="zeroOpsAgentId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.Initializer.parameter.zeroOpsAgentId"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id | ZeroOpsAgent#zero_ops_agent_id}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance">putAutomaticMaintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs">putRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope">putScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetAutomaticMaintenance">resetAutomaticMaintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetCustomInstructionsPath">resetCustomInstructionsPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetPauseStatus">resetPauseStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetRunAs">resetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetZeroOpsAgentId">resetZeroOpsAgentId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAutomaticMaintenance` <a name="putAutomaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance"></a>

```java
public void putAutomaticMaintenance(ZeroOpsAgentAutomaticMaintenance value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putAutomaticMaintenance.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig"></a>

```java
public void putProviderConfig(ZeroOpsAgentProviderConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

---

##### `putRunAs` <a name="putRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs"></a>

```java
public void putRunAs(ZeroOpsAgentRunAs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

---

##### `putScope` <a name="putScope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope"></a>

```java
public void putScope(ZeroOpsAgentScope value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.putScope.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

---

##### `resetAutomaticMaintenance` <a name="resetAutomaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetAutomaticMaintenance"></a>

```java
public void resetAutomaticMaintenance()
```

##### `resetCustomInstructionsPath` <a name="resetCustomInstructionsPath" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetCustomInstructionsPath"></a>

```java
public void resetCustomInstructionsPath()
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetPauseStatus` <a name="resetPauseStatus" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetPauseStatus"></a>

```java
public void resetPauseStatus()
```

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetProviderConfig"></a>

```java
public void resetProviderConfig()
```

##### `resetRunAs` <a name="resetRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetRunAs"></a>

```java
public void resetRunAs()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetScope"></a>

```java
public void resetScope()
```

##### `resetZeroOpsAgentId` <a name="resetZeroOpsAgentId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.resetZeroOpsAgentId"></a>

```java
public void resetZeroOpsAgentId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a ZeroOpsAgent resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isConstruct"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgent;

ZeroOpsAgent.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgent;

ZeroOpsAgent.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgent;

ZeroOpsAgent.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgent;

ZeroOpsAgent.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),ZeroOpsAgent.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a ZeroOpsAgent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the ZeroOpsAgent to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing ZeroOpsAgent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenance">automaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference">ZeroOpsAgentAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.createTime">createTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference">ZeroOpsAgentProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference">ZeroOpsAgentRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference">ZeroOpsAgentScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.updateTime">updateTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenanceInput">automaticMaintenanceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPathInput">customInstructionsPathInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.descriptionInput">descriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayNameInput">displayNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatusInput">pauseStatusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfigInput">providerConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAsInput">runAsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scopeInput">scopeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentIdInput">zeroOpsAgentIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPath">customInstructionsPath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayName">displayName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatus">pauseStatus</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentId">zeroOpsAgentId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `automaticMaintenance`<sup>Required</sup> <a name="automaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenance"></a>

```java
public ZeroOpsAgentAutomaticMaintenanceOutputReference getAutomaticMaintenance();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference">ZeroOpsAgentAutomaticMaintenanceOutputReference</a>

---

##### `createTime`<sup>Required</sup> <a name="createTime" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.createTime"></a>

```java
public java.lang.String getCreateTime();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfig"></a>

```java
public ZeroOpsAgentProviderConfigOutputReference getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference">ZeroOpsAgentProviderConfigOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAs"></a>

```java
public ZeroOpsAgentRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference">ZeroOpsAgentRunAsOutputReference</a>

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scope"></a>

```java
public ZeroOpsAgentScopeOutputReference getScope();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference">ZeroOpsAgentScopeOutputReference</a>

---

##### `updateTime`<sup>Required</sup> <a name="updateTime" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.updateTime"></a>

```java
public java.lang.String getUpdateTime();
```

- *Type:* java.lang.String

---

##### `automaticMaintenanceInput`<sup>Optional</sup> <a name="automaticMaintenanceInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.automaticMaintenanceInput"></a>

```java
public IResolvable|ZeroOpsAgentAutomaticMaintenance getAutomaticMaintenanceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

---

##### `customInstructionsPathInput`<sup>Optional</sup> <a name="customInstructionsPathInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPathInput"></a>

```java
public java.lang.String getCustomInstructionsPathInput();
```

- *Type:* java.lang.String

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.descriptionInput"></a>

```java
public java.lang.String getDescriptionInput();
```

- *Type:* java.lang.String

---

##### `displayNameInput`<sup>Optional</sup> <a name="displayNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayNameInput"></a>

```java
public java.lang.String getDisplayNameInput();
```

- *Type:* java.lang.String

---

##### `pauseStatusInput`<sup>Optional</sup> <a name="pauseStatusInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatusInput"></a>

```java
public java.lang.String getPauseStatusInput();
```

- *Type:* java.lang.String

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.providerConfigInput"></a>

```java
public IResolvable|ZeroOpsAgentProviderConfig getProviderConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

---

##### `runAsInput`<sup>Optional</sup> <a name="runAsInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.runAsInput"></a>

```java
public IResolvable|ZeroOpsAgentRunAs getRunAsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.scopeInput"></a>

```java
public IResolvable|ZeroOpsAgentScope getScopeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

---

##### `zeroOpsAgentIdInput`<sup>Optional</sup> <a name="zeroOpsAgentIdInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentIdInput"></a>

```java
public java.lang.String getZeroOpsAgentIdInput();
```

- *Type:* java.lang.String

---

##### `customInstructionsPath`<sup>Required</sup> <a name="customInstructionsPath" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.customInstructionsPath"></a>

```java
public java.lang.String getCustomInstructionsPath();
```

- *Type:* java.lang.String

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.displayName"></a>

```java
public java.lang.String getDisplayName();
```

- *Type:* java.lang.String

---

##### `pauseStatus`<sup>Required</sup> <a name="pauseStatus" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.pauseStatus"></a>

```java
public java.lang.String getPauseStatus();
```

- *Type:* java.lang.String

---

##### `zeroOpsAgentId`<sup>Required</sup> <a name="zeroOpsAgentId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.zeroOpsAgentId"></a>

```java
public java.lang.String getZeroOpsAgentId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgent.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentAutomaticMaintenance <a name="ZeroOpsAgentAutomaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentAutomaticMaintenance;

ZeroOpsAgentAutomaticMaintenance.builder()
//  .mode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.property.mode">mode</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#mode \| ZeroOpsAgent#mode}. |

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#mode | ZeroOpsAgent#mode}.

---

### ZeroOpsAgentConfig <a name="ZeroOpsAgentConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentConfig;

ZeroOpsAgentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .displayName(java.lang.String)
//  .automaticMaintenance(ZeroOpsAgentAutomaticMaintenance)
//  .customInstructionsPath(java.lang.String)
//  .description(java.lang.String)
//  .pauseStatus(java.lang.String)
//  .providerConfig(ZeroOpsAgentProviderConfig)
//  .runAs(ZeroOpsAgentRunAs)
//  .scope(ZeroOpsAgentScope)
//  .zeroOpsAgentId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.displayName">displayName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name \| ZeroOpsAgent#display_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.automaticMaintenance">automaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance \| ZeroOpsAgent#automatic_maintenance}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.customInstructionsPath">customInstructionsPath</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path \| ZeroOpsAgent#custom_instructions_path}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.description">description</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description \| ZeroOpsAgent#description}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.pauseStatus">pauseStatus</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status \| ZeroOpsAgent#pause_status}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config \| ZeroOpsAgent#provider_config}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.scope">scope</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope \| ZeroOpsAgent#scope}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.zeroOpsAgentId">zeroOpsAgentId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id \| ZeroOpsAgent#zero_ops_agent_id}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.displayName"></a>

```java
public java.lang.String getDisplayName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#display_name | ZeroOpsAgent#display_name}.

---

##### `automaticMaintenance`<sup>Optional</sup> <a name="automaticMaintenance" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.automaticMaintenance"></a>

```java
public ZeroOpsAgentAutomaticMaintenance getAutomaticMaintenance();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#automatic_maintenance | ZeroOpsAgent#automatic_maintenance}.

---

##### `customInstructionsPath`<sup>Optional</sup> <a name="customInstructionsPath" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.customInstructionsPath"></a>

```java
public java.lang.String getCustomInstructionsPath();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#custom_instructions_path | ZeroOpsAgent#custom_instructions_path}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#description | ZeroOpsAgent#description}.

---

##### `pauseStatus`<sup>Optional</sup> <a name="pauseStatus" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.pauseStatus"></a>

```java
public java.lang.String getPauseStatus();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#pause_status | ZeroOpsAgent#pause_status}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.providerConfig"></a>

```java
public ZeroOpsAgentProviderConfig getProviderConfig();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#provider_config | ZeroOpsAgent#provider_config}.

---

##### `runAs`<sup>Optional</sup> <a name="runAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.runAs"></a>

```java
public ZeroOpsAgentRunAs getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.scope"></a>

```java
public ZeroOpsAgentScope getScope();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#scope | ZeroOpsAgent#scope}.

---

##### `zeroOpsAgentId`<sup>Optional</sup> <a name="zeroOpsAgentId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentConfig.property.zeroOpsAgentId"></a>

```java
public java.lang.String getZeroOpsAgentId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#zero_ops_agent_id | ZeroOpsAgent#zero_ops_agent_id}.

---

### ZeroOpsAgentProviderConfig <a name="ZeroOpsAgentProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentProviderConfig;

ZeroOpsAgentProviderConfig.builder()
//  .workspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#workspace_id \| ZeroOpsAgent#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#workspace_id | ZeroOpsAgent#workspace_id}.

---

### ZeroOpsAgentRunAs <a name="ZeroOpsAgentRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentRunAs;

ZeroOpsAgentRunAs.builder()
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScope <a name="ZeroOpsAgentScope" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScope;

ZeroOpsAgentScope.builder()
//  .exclude(IResolvable|java.util.List<ZeroOpsAgentScopeExclude>)
//  .include(IResolvable|java.util.List<ZeroOpsAgentScopeInclude>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.exclude">exclude</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#exclude \| ZeroOpsAgent#exclude}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.include">include</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#include \| ZeroOpsAgent#include}. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.exclude"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeExclude> getExclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#exclude | ZeroOpsAgent#exclude}.

---

##### `include`<sup>Optional</sup> <a name="include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope.property.include"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeInclude> getInclude();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#include | ZeroOpsAgent#include}.

---

### ZeroOpsAgentScopeExclude <a name="ZeroOpsAgentScopeExclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeExclude;

ZeroOpsAgentScopeExclude.builder()
//  .jobId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id \| ZeroOpsAgent#job_id}. |

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id | ZeroOpsAgent#job_id}.

---

### ZeroOpsAgentScopeInclude <a name="ZeroOpsAgentScopeInclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeInclude;

ZeroOpsAgentScopeInclude.builder()
//  .allAccessible(ZeroOpsAgentScopeIncludeAllAccessible)
//  .jobId(java.lang.String)
//  .owner(ZeroOpsAgentScopeIncludeOwner)
//  .runAs(ZeroOpsAgentScopeIncludeRunAs)
//  .schema(java.lang.String)
//  .tag(ZeroOpsAgentScopeIncludeTag)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#all_accessible \| ZeroOpsAgent#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.jobId">jobId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id \| ZeroOpsAgent#job_id}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#owner \| ZeroOpsAgent#owner}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as \| ZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.schema">schema</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#schema \| ZeroOpsAgent#schema}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#tag \| ZeroOpsAgent#tag}. |

---

##### `allAccessible`<sup>Optional</sup> <a name="allAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.allAccessible"></a>

```java
public ZeroOpsAgentScopeIncludeAllAccessible getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#all_accessible | ZeroOpsAgent#all_accessible}.

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#job_id | ZeroOpsAgent#job_id}.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.owner"></a>

```java
public ZeroOpsAgentScopeIncludeOwner getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#owner | ZeroOpsAgent#owner}.

---

##### `runAs`<sup>Optional</sup> <a name="runAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.runAs"></a>

```java
public ZeroOpsAgentScopeIncludeRunAs getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#run_as | ZeroOpsAgent#run_as}.

---

##### `schema`<sup>Optional</sup> <a name="schema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#schema | ZeroOpsAgent#schema}.

---

##### `tag`<sup>Optional</sup> <a name="tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude.property.tag"></a>

```java
public ZeroOpsAgentScopeIncludeTag getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#tag | ZeroOpsAgent#tag}.

---

### ZeroOpsAgentScopeIncludeAllAccessible <a name="ZeroOpsAgentScopeIncludeAllAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeAllAccessible;

ZeroOpsAgentScopeIncludeAllAccessible.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

### ZeroOpsAgentScopeIncludeOwner <a name="ZeroOpsAgentScopeIncludeOwner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeOwner;

ZeroOpsAgentScopeIncludeOwner.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScopeIncludeRunAs <a name="ZeroOpsAgentScopeIncludeRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeRunAs;

ZeroOpsAgentScopeIncludeRunAs.builder()
//  .resourceTypes(java.util.List<java.lang.String>)
//  .servicePrincipalName(java.lang.String)
//  .userName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name \| ZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.userName">userName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name \| ZeroOpsAgent#user_name}. |

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `servicePrincipalName`<sup>Optional</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#service_principal_name | ZeroOpsAgent#service_principal_name}.

---

##### `userName`<sup>Optional</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#user_name | ZeroOpsAgent#user_name}.

---

### ZeroOpsAgentScopeIncludeTag <a name="ZeroOpsAgentScopeIncludeTag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeTag;

ZeroOpsAgentScopeIncludeTag.builder()
    .key(java.lang.String)
//  .resourceTypes(java.util.List<java.lang.String>)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#key \| ZeroOpsAgent#key}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types \| ZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.value">value</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#value \| ZeroOpsAgent#value}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#key | ZeroOpsAgent#key}.

---

##### `resourceTypes`<sup>Optional</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#resource_types | ZeroOpsAgent#resource_types}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent#value | ZeroOpsAgent#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentAutomaticMaintenanceOutputReference <a name="ZeroOpsAgentAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentAutomaticMaintenanceOutputReference;

new ZeroOpsAgentAutomaticMaintenanceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode"></a>

```java
public void resetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentAutomaticMaintenance getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentAutomaticMaintenance">ZeroOpsAgentAutomaticMaintenance</a>

---


### ZeroOpsAgentProviderConfigOutputReference <a name="ZeroOpsAgentProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentProviderConfigOutputReference;

new ZeroOpsAgentProviderConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId"></a>

```java
public void resetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput"></a>

```java
public java.lang.String getWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.workspaceId"></a>

```java
public java.lang.String getWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentProviderConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentProviderConfig">ZeroOpsAgentProviderConfig</a>

---


### ZeroOpsAgentRunAsOutputReference <a name="ZeroOpsAgentRunAsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentRunAsOutputReference;

new ZeroOpsAgentRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAsOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentRunAs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentRunAs">ZeroOpsAgentRunAs</a>

---


### ZeroOpsAgentScopeExcludeList <a name="ZeroOpsAgentScopeExcludeList" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeExcludeList;

new ZeroOpsAgentScopeExcludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get"></a>

```java
public ZeroOpsAgentScopeExcludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeExclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>>

---


### ZeroOpsAgentScopeExcludeOutputReference <a name="ZeroOpsAgentScopeExcludeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeExcludeOutputReference;

new ZeroOpsAgentScopeExcludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeExclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>

---


### ZeroOpsAgentScopeIncludeAllAccessibleOutputReference <a name="ZeroOpsAgentScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference;

new ZeroOpsAgentScopeIncludeAllAccessibleOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeAllAccessible getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

---


### ZeroOpsAgentScopeIncludeList <a name="ZeroOpsAgentScopeIncludeList" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeList;

new ZeroOpsAgentScopeIncludeList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get"></a>

```java
public ZeroOpsAgentScopeIncludeOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList.property.internalValue"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeInclude> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>>

---


### ZeroOpsAgentScopeIncludeOutputReference <a name="ZeroOpsAgentScopeIncludeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeOutputReference;

new ZeroOpsAgentScopeIncludeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible">putAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner">putOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs">putRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag">putTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible">resetAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetJobId">resetJobId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetOwner">resetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetRunAs">resetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetSchema">resetSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetTag">resetTag</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAllAccessible` <a name="putAllAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible"></a>

```java
public void putAllAccessible(ZeroOpsAgentScopeIncludeAllAccessible value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `putOwner` <a name="putOwner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner"></a>

```java
public void putOwner(ZeroOpsAgentScopeIncludeOwner value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

---

##### `putRunAs` <a name="putRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs"></a>

```java
public void putRunAs(ZeroOpsAgentScopeIncludeRunAs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

---

##### `putTag` <a name="putTag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag"></a>

```java
public void putTag(ZeroOpsAgentScopeIncludeTag value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

---

##### `resetAllAccessible` <a name="resetAllAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible"></a>

```java
public void resetAllAccessible()
```

##### `resetJobId` <a name="resetJobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetJobId"></a>

```java
public void resetJobId()
```

##### `resetOwner` <a name="resetOwner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetOwner"></a>

```java
public void resetOwner()
```

##### `resetRunAs` <a name="resetRunAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetRunAs"></a>

```java
public void resetRunAs()
```

##### `resetSchema` <a name="resetSchema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetSchema"></a>

```java
public void resetSchema()
```

##### `resetTag` <a name="resetTag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.resetTag"></a>

```java
public void resetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessible">allAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference">ZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.owner">owner</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference">ZeroOpsAgentScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAs">runAs</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference">ZeroOpsAgentScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tag">tag</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference">ZeroOpsAgentScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput">allAccessibleInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput">jobIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.ownerInput">ownerInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAsInput">runAsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schemaInput">schemaInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tagInput">tagInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobId">jobId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schema">schema</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `allAccessible`<sup>Required</sup> <a name="allAccessible" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessible"></a>

```java
public ZeroOpsAgentScopeIncludeAllAccessibleOutputReference getAllAccessible();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessibleOutputReference">ZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a>

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.owner"></a>

```java
public ZeroOpsAgentScopeIncludeOwnerOutputReference getOwner();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference">ZeroOpsAgentScopeIncludeOwnerOutputReference</a>

---

##### `runAs`<sup>Required</sup> <a name="runAs" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAs"></a>

```java
public ZeroOpsAgentScopeIncludeRunAsOutputReference getRunAs();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference">ZeroOpsAgentScopeIncludeRunAsOutputReference</a>

---

##### `tag`<sup>Required</sup> <a name="tag" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tag"></a>

```java
public ZeroOpsAgentScopeIncludeTagOutputReference getTag();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference">ZeroOpsAgentScopeIncludeTagOutputReference</a>

---

##### `allAccessibleInput`<sup>Optional</sup> <a name="allAccessibleInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeAllAccessible getAllAccessibleInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeAllAccessible">ZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `jobIdInput`<sup>Optional</sup> <a name="jobIdInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput"></a>

```java
public java.lang.String getJobIdInput();
```

- *Type:* java.lang.String

---

##### `ownerInput`<sup>Optional</sup> <a name="ownerInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.ownerInput"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeOwner getOwnerInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

---

##### `runAsInput`<sup>Optional</sup> <a name="runAsInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.runAsInput"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeRunAs getRunAsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

---

##### `schemaInput`<sup>Optional</sup> <a name="schemaInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schemaInput"></a>

```java
public java.lang.String getSchemaInput();
```

- *Type:* java.lang.String

---

##### `tagInput`<sup>Optional</sup> <a name="tagInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.tagInput"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeTag getTagInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.jobId"></a>

```java
public java.lang.String getJobId();
```

- *Type:* java.lang.String

---

##### `schema`<sup>Required</sup> <a name="schema" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.schema"></a>

```java
public java.lang.String getSchema();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeInclude getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>

---


### ZeroOpsAgentScopeIncludeOwnerOutputReference <a name="ZeroOpsAgentScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeOwnerOutputReference;

new ZeroOpsAgentScopeIncludeOwnerOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeOwner getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeOwner">ZeroOpsAgentScopeIncludeOwner</a>

---


### ZeroOpsAgentScopeIncludeRunAsOutputReference <a name="ZeroOpsAgentScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeRunAsOutputReference;

new ZeroOpsAgentScopeIncludeRunAsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName">resetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName">resetUserName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetServicePrincipalName` <a name="resetServicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```java
public void resetServicePrincipalName()
```

##### `resetUserName` <a name="resetUserName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName"></a>

```java
public void resetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">servicePrincipalNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput">userNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName">servicePrincipalName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName">userName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalNameInput`<sup>Optional</sup> <a name="servicePrincipalNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```java
public java.lang.String getServicePrincipalNameInput();
```

- *Type:* java.lang.String

---

##### `userNameInput`<sup>Optional</sup> <a name="userNameInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```java
public java.lang.String getUserNameInput();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `servicePrincipalName`<sup>Required</sup> <a name="servicePrincipalName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```java
public java.lang.String getServicePrincipalName();
```

- *Type:* java.lang.String

---

##### `userName`<sup>Required</sup> <a name="userName" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName"></a>

```java
public java.lang.String getUserName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeRunAs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeRunAs">ZeroOpsAgentScopeIncludeRunAs</a>

---


### ZeroOpsAgentScopeIncludeTagOutputReference <a name="ZeroOpsAgentScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeIncludeTagOutputReference;

new ZeroOpsAgentScopeIncludeTagOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes">resetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceTypes` <a name="resetResourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes"></a>

```java
public void resetResourceTypes()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput">resourceTypesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes">resourceTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `resourceTypesInput`<sup>Optional</sup> <a name="resourceTypesInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```java
public java.util.List<java.lang.String> getResourceTypesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `resourceTypes`<sup>Required</sup> <a name="resourceTypes" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes"></a>

```java
public java.util.List<java.lang.String> getResourceTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScopeIncludeTag getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeTag">ZeroOpsAgentScopeIncludeTag</a>

---


### ZeroOpsAgentScopeOutputReference <a name="ZeroOpsAgentScopeOutputReference" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.zero_ops_agent.ZeroOpsAgentScopeOutputReference;

new ZeroOpsAgentScopeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude">putExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude">putInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetExclude">resetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetInclude">resetInclude</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExclude` <a name="putExclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude"></a>

```java
public void putExclude(IResolvable|java.util.List<ZeroOpsAgentScopeExclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>>

---

##### `putInclude` <a name="putInclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude"></a>

```java
public void putInclude(IResolvable|java.util.List<ZeroOpsAgentScopeInclude> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>>

---

##### `resetExclude` <a name="resetExclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetExclude"></a>

```java
public void resetExclude()
```

##### `resetInclude` <a name="resetInclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.resetInclude"></a>

```java
public void resetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.exclude">exclude</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList">ZeroOpsAgentScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.include">include</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList">ZeroOpsAgentScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.excludeInput">excludeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.includeInput">includeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `exclude`<sup>Required</sup> <a name="exclude" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.exclude"></a>

```java
public ZeroOpsAgentScopeExcludeList getExclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExcludeList">ZeroOpsAgentScopeExcludeList</a>

---

##### `include`<sup>Required</sup> <a name="include" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.include"></a>

```java
public ZeroOpsAgentScopeIncludeList getInclude();
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeIncludeList">ZeroOpsAgentScopeIncludeList</a>

---

##### `excludeInput`<sup>Optional</sup> <a name="excludeInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.excludeInput"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeExclude> getExcludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeExclude">ZeroOpsAgentScopeExclude</a>>

---

##### `includeInput`<sup>Optional</sup> <a name="includeInput" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.includeInput"></a>

```java
public IResolvable|java.util.List<ZeroOpsAgentScopeInclude> getIncludeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeInclude">ZeroOpsAgentScopeInclude</a>>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScopeOutputReference.property.internalValue"></a>

```java
public IResolvable|ZeroOpsAgentScope getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgent.ZeroOpsAgentScope">ZeroOpsAgentScope</a>

---




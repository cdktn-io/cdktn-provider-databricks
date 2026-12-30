# `accountIamIdentityVisibilityFilterV2` Submodule <a name="`accountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AccountIamIdentityVisibilityFilterV2 <a name="AccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2;

AccountIamIdentityVisibilityFilterV2.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .parent(java.lang.String)
    .principalType(java.lang.String)
//  .exact(AccountIamIdentityVisibilityFilterV2Exact)
//  .identityVisibilityFilterId(java.lang.String)
//  .prefix(AccountIamIdentityVisibilityFilterV2Prefix)
//  .regex(AccountIamIdentityVisibilityFilterV2Regex)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.parent">parent</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.principalType">principalType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.identityVisibilityFilterId">identityVisibilityFilterId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.parent"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.principalType"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `exact`<sup>Optional</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.exact"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `identityVisibilityFilterId`<sup>Optional</sup> <a name="identityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.identityVisibilityFilterId"></a>

- *Type:* java.lang.String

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
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact">putExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix">putPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex">putRegex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact">resetExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId">resetIdentityVisibilityFilterId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix">resetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex">resetRegex</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putExact` <a name="putExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact"></a>

```java
public void putExact(AccountIamIdentityVisibilityFilterV2Exact value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `putPrefix` <a name="putPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix"></a>

```java
public void putPrefix(AccountIamIdentityVisibilityFilterV2Prefix value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `putRegex` <a name="putRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex"></a>

```java
public void putRegex(AccountIamIdentityVisibilityFilterV2Regex value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `resetExact` <a name="resetExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact"></a>

```java
public void resetExact()
```

##### `resetIdentityVisibilityFilterId` <a name="resetIdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId"></a>

```java
public void resetIdentityVisibilityFilterId()
```

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix"></a>

```java
public void resetPrefix()
```

##### `resetRegex` <a name="resetRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex"></a>

```java
public void resetRegex()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2;

AccountIamIdentityVisibilityFilterV2.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2;

AccountIamIdentityVisibilityFilterV2.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2;

AccountIamIdentityVisibilityFilterV2.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2;

AccountIamIdentityVisibilityFilterV2.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AccountIamIdentityVisibilityFilterV2.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput">exactInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput">identityVisibilityFilterIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput">parentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput">prefixInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput">principalTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput">regexInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId">identityVisibilityFilterId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent">parent</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType">principalType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact"></a>

```java
public AccountIamIdentityVisibilityFilterV2ExactOutputReference getExact();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```java
public AccountIamIdentityVisibilityFilterV2PrefixOutputReference getPrefix();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex"></a>

```java
public AccountIamIdentityVisibilityFilterV2RegexOutputReference getRegex();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `exactInput`<sup>Optional</sup> <a name="exactInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Exact getExactInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `identityVisibilityFilterIdInput`<sup>Optional</sup> <a name="identityVisibilityFilterIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput"></a>

```java
public java.lang.String getIdentityVisibilityFilterIdInput();
```

- *Type:* java.lang.String

---

##### `parentInput`<sup>Optional</sup> <a name="parentInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput"></a>

```java
public java.lang.String getParentInput();
```

- *Type:* java.lang.String

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Prefix getPrefixInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `principalTypeInput`<sup>Optional</sup> <a name="principalTypeInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput"></a>

```java
public java.lang.String getPrincipalTypeInput();
```

- *Type:* java.lang.String

---

##### `regexInput`<sup>Optional</sup> <a name="regexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Regex getRegexInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `identityVisibilityFilterId`<sup>Required</sup> <a name="identityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId"></a>

```java
public java.lang.String getIdentityVisibilityFilterId();
```

- *Type:* java.lang.String

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent"></a>

```java
public java.lang.String getParent();
```

- *Type:* java.lang.String

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```java
public java.lang.String getPrincipalType();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AccountIamIdentityVisibilityFilterV2Config <a name="AccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2Config;

AccountIamIdentityVisibilityFilterV2Config.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .parent(java.lang.String)
    .principalType(java.lang.String)
//  .exact(AccountIamIdentityVisibilityFilterV2Exact)
//  .identityVisibilityFilterId(java.lang.String)
//  .prefix(AccountIamIdentityVisibilityFilterV2Prefix)
//  .regex(AccountIamIdentityVisibilityFilterV2Regex)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent">parent</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType">principalType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId">identityVisibilityFilterId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent"></a>

```java
public java.lang.String getParent();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType"></a>

```java
public java.lang.String getPrincipalType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `exact`<sup>Optional</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact"></a>

```java
public AccountIamIdentityVisibilityFilterV2Exact getExact();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `identityVisibilityFilterId`<sup>Optional</sup> <a name="identityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId"></a>

```java
public java.lang.String getIdentityVisibilityFilterId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix"></a>

```java
public AccountIamIdentityVisibilityFilterV2Prefix getPrefix();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `regex`<sup>Optional</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex"></a>

```java
public AccountIamIdentityVisibilityFilterV2Regex getRegex();
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

### AccountIamIdentityVisibilityFilterV2Exact <a name="AccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2Exact;

AccountIamIdentityVisibilityFilterV2Exact.builder()
    .externalId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId">externalId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id \| AccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```java
public java.lang.String getExternalId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

### AccountIamIdentityVisibilityFilterV2Prefix <a name="AccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2Prefix;

AccountIamIdentityVisibilityFilterV2Prefix.builder()
    .displayNamePrefix(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">displayNamePrefix</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix \| AccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```java
public java.lang.String getDisplayNamePrefix();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### AccountIamIdentityVisibilityFilterV2Regex <a name="AccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2Regex;

AccountIamIdentityVisibilityFilterV2Regex.builder()
    .displayNameRegex(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">displayNameRegex</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex \| AccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```java
public java.lang.String getDisplayNameRegex();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### AccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="AccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2ExactOutputReference;

new AccountIamIdentityVisibilityFilterV2ExactOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">externalIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">externalId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `externalIdInput`<sup>Optional</sup> <a name="externalIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```java
public java.lang.String getExternalIdInput();
```

- *Type:* java.lang.String

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```java
public java.lang.String getExternalId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Exact getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---


### AccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="AccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference;

new AccountIamIdentityVisibilityFilterV2PrefixOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">displayNamePrefixInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">displayNamePrefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `displayNamePrefixInput`<sup>Optional</sup> <a name="displayNamePrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```java
public java.lang.String getDisplayNamePrefixInput();
```

- *Type:* java.lang.String

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```java
public java.lang.String getDisplayNamePrefix();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Prefix getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---


### AccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="AccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```java
import io.cdktn.providers.databricks.account_iam_identity_visibility_filter_v2.AccountIamIdentityVisibilityFilterV2RegexOutputReference;

new AccountIamIdentityVisibilityFilterV2RegexOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">displayNameRegexInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">displayNameRegex</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `displayNameRegexInput`<sup>Optional</sup> <a name="displayNameRegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```java
public java.lang.String getDisplayNameRegexInput();
```

- *Type:* java.lang.String

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```java
public java.lang.String getDisplayNameRegex();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```java
public IResolvable|AccountIamIdentityVisibilityFilterV2Regex getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---




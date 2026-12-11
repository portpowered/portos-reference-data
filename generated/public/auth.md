# Auth.md

Authentication and dynamic client registration

All supported agents use the same OAuth components. REST and MCP select different protected resources; DCR and CIMD select different registration methods. Neither product branding nor registration grants device access.

Choose one reading path. This complete walkthrough already includes discovery, registration, consent, token lifecycle and authorization rules below; you do not need to fetch those component links again. If your connector already implements some steps, read only the missing components instead. Both paths use the same canonical instructions.

For REST, use the discovered issuer as the OAuth resource. For MCP, use the MCP protected-resource metadata. Keep that choice through authorization, exchange and refresh. If you chose the wrong transport, start a new authorization flow for the correct resource; refresh does not switch audiences.

Walkthrough steps (the linked components are also included below):

1. [Discover endpoints and choose REST or MCP](/docs/for-ai/guides/oauth-discovery.md).
2. [Register with DCR or supported CIMD](/docs/for-ai/guides/oauth-client-registration.md). Remote callbacks require HTTPS; local callback registrations contain only localhost/loopback callbacks. Repeated canonical fingerprints reuse the original public client without expanding scopes.
3. [Obtain user consent and validate the callback](/docs/for-ai/guides/oauth-consent-and-callback.md). PKCE S256 is required. Pause for the user to sign in and approve access.
4. [Exchange, refresh and revoke tokens](/docs/for-ai/guides/oauth-token-lifecycle.md). Keep the same canonical resource through authorization, exchange and refresh.
5. [Verify the connection](/docs/for-ai/guides/first-setup.md), then use [the REST quickstart](/docs/for-ai/guides/quickstart.md) or your client's MCP tools.

Read [authorization rules](/docs/for-ai/guides/authorization-rules.md) for scopes, principal/resource policies, sharing and denial diagnosis. Never ask for a Google password, paste credentials into chat, or approve the agent's own grant. Claimed client names such as Muse and Grok remain unverified.

## Discover the OAuth server and choose REST or MCP

This discovery step is shared by every client. The API is https://api.portoperatingsystem.com and the authorization server is https://auth.portoperatingsystem.com. Fetch the API's /.well-known/oauth-authorization-server document anonymously. Read issuer, authorization_endpoint, token_endpoint, registration_endpoint, revocation_endpoint and scopes_supported. Use the returned auth endpoints exactly. The issuer and API resource have different origins; do not use the auth issuer as the API destination or token audience. Port OS exposes OAuth authorization-server metadata here; it does not advertise OpenID Connect discovery or issue OpenID Connect ID tokens.

| Interface | API destination | OAuth resource |
| --- | --- | --- |
| REST | https://api.portoperatingsystem.com plus the documented operation path | https://api.portoperatingsystem.com |
| MCP | https://api.portoperatingsystem.com/mcp, Streamable HTTP | The resource returned by /.well-known/oauth-protected-resource/mcp |

An MCP connector can start at https://api.portoperatingsystem.com/mcp and follow its WWW-Authenticate resource_metadata URL. Fetch that public metadata and the authorization server it names. MCP initialization alone does not prove that the account's devices are accessible. Never use a REST token on MCP or an MCP token on REST.

Choose the transport before authorizing. Omitting resource at authorization selects REST. Supply the discovered resource explicitly to select MCP. Code exchange and refresh may omit resource and inherit the grant audience; an explicit resource must stay unchanged. If a REST request fails because you authorized the MCP resource (or the reverse), obtain a new user authorization for the correct resource. Refresh cannot change the token's audience.

Choose one supported [client registration method](/docs/for-ai/guides/oauth-client-registration.md), then follow the same [consent and callback steps](/docs/for-ai/guides/oauth-consent-and-callback.md). If metadata omits registration_endpoint, new DCR registration is unavailable; do not guess a replacement endpoint or silently switch to another client's credentials.

See [scopes and resource rules](/docs/for-ai/guides/authorization-rules.md). Authorization-server scopes_supported describes server vocabulary; a particular client's accepted scopes can be narrower.

### Carry discovery values into every request

This JavaScript fragment initializes a REST connection. Keep `authorizationServer` and `resource` for the consent and token examples; the API base is the protected resource, independently of the discovered auth issuer.

```javascript
const apiBase = 'https://api.portoperatingsystem.com';
const response = await fetch(apiBase + '/.well-known/oauth-authorization-server');
if (!response.ok) throw new Error('OAuth discovery failed');
const authorizationServer = await response.json();
const resource = apiBase;
```

For MCP, assign `resource` from the protected-resource metadata's `resource` field instead. Keep the auth issuer separate from the API resource. A wrong `resource` can produce an `invalid_target` error callback even when client registration succeeded.

Canonical component: [Discover the OAuth server and choose REST or MCP](/docs/for-ai/guides/oauth-discovery.md).

## Register an OAuth client with DCR or CIMD

Start with [discovery](/docs/for-ai/guides/oauth-discovery.md). DCR and CIMD identify a client; they do not sign in a user or grant device access. Both use the same PKCE consent and callback flow and the same token lifecycle as [website based auth](/docs/for-ai/guides/oauth-website-auth.md). Neither can use the device flow. Register by hand when you need a confidential client or the device flow.

### Dynamic client registration

Prefer CIMD where a client supports it. Port OS keeps DCR for clients that already use it.

POST application/json to the discovered registration_endpoint (https://auth.portoperatingsystem.com/oauth/register). Send one JSON document of at most 16 KiB:

```json
{
  "client_name": "My device assistant",
  "redirect_uris": ["https://your-client.example/oauth/callback"],
  "token_endpoint_auth_method": "none",
  "grant_types": ["authorization_code", "refresh_token"],
  "response_types": ["code"],
  "scope": "endpoint:read message:send"
}
```

The same request with curl:

```bash
curl -X POST https://auth.portoperatingsystem.com/oauth/register \
  -H "Content-Type: application/json" \
  -d '{
    "client_name": "My device assistant",
    "redirect_uris": ["https://your-client.example/oauth/callback"],
    "token_endpoint_auth_method": "none",
    "grant_types": ["authorization_code", "refresh_token"],
    "response_types": ["code"],
    "scope": "endpoint:read message:send"
  }'
```

Provide one to eight exact redirect_uris. Remote callbacks require HTTPS. Local clients may use exact HTTP callbacks on localhost or literal loopback IPs, such as http://127.0.0.1:8765/callback. All callbacks in a registration must be local or all must be remote; these sets cannot be mixed. No fragments or user information are permitted. Start the local callback listener before authorization. The website's OAuth client page enforces this same callback-set policy.

token_endpoint_auth_method must be none: dynamic registration creates public clients that rely on PKCE and never receive a client_secret. Any other value, including leaving it out, is refused with invalid_client_metadata. Grant types are authorization_code, optionally with refresh_token (both by default), and response_types is code. client_name is limited to 200 characters; a registration without one is named "Unverified OAuth client". software_statement is rejected with unapproved_software_statement.

Success is 201 with client_id, client_id_issued_at and accepted metadata. Supported DCR scopes are endpoint:read, endpoint:write, message:read, message:send, group:read, group:manage, subscription:read and subscription:write. A registration without scope gets all of them, so the client can request any at authorization, where the user's consent decides what the token gets. Request only the task's necessary scopes and check the returned scope. By default, scopes outside this list, such as flow, secret, principal and access-control scopes, are available only to clients you register by hand.

The registration fingerprint is SHA-256 of compact canonical JSON with sorted object keys and sorted redirect_uris, grant_types and response_types arrays, plus client_name, token_endpoint_auth_method and the normalized requested scope. The scope is split on spaces, deduplicated and sorted, so scope order does not matter. Defaults are applied before hashing. Array ordering does not create another client. A matching registration returns the original client ID, issue time, scopes and descriptive metadata, and never overwrites the existing client. A different scope is a different fingerprint, so it gets a new client ID; an existing client's scopes are never widened. Descriptive metadata such as software_id does not change the fingerprint. Fingerprinting is deduplication, not proof of callback ownership or vendor identity.

Default quotas are 1,000 new registrations per rolling day and 10,000 retained registrations. Reuse does not consume new-registration quota. A quota failure returns 429 with Retry-After. An operator can disable new registrations (503) without retiring existing grants. Read the [registration operation](/docs/for-ai/operations/registerDynamicOAuthClient.md) for exact request, response and error schemas.

### Client information metadata documents

A client uses the HTTPS URL of its metadata document as its client_id instead of posting a registration request. This is the client ID metadata document (CIMD) that the authorization server metadata advertises as client_id_metadata_document_supported. Any public HTTPS URL is accepted. It has no query, fragment or user information, and it cannot name localhost, a loopback or private address.

Publish a JSON document at that URL:

```json
{
  "client_id": "https://your-client.example/oauth/client.json",
  "client_name": "My device assistant",
  "redirect_uris": ["https://your-client.example/oauth/callback"],
  "token_endpoint_auth_method": "none"
}
```

The document must answer with HTTP 200, stay under 64 KiB, repeat the same URL as client_id, and include client_name and at least one redirect URI. Every redirect URI must be an exact HTTPS callback. token_endpoint_auth_method is none (the default, a public PKCE client) or private_key_jwt, which also needs token_endpoint_auth_signing_alg of RS256 or ES256 and an HTTPS, non-loopback jwks_uri. Other methods are refused.

Port OS retrieves and validates the document on every authorization attempt; redirects from the metadata fetch are refused. A CIMD client must send the resource parameter at authorization and at refresh ([website based auth](/docs/for-ai/guides/oauth-website-auth.md)). Its grant types are authorization_code and refresh_token. It can request endpoint:read, endpoint:write, message:send, group:read, group:manage, subscription:read and subscription:write; message:read is not granted to CIMD clients. Do not pretend another client's metadata URL belongs to you.

client_name, software_id, software_version and client_uri remain unverified claims. No trusted software-statement issuer is configured. A registration called Muse or Grok does not establish a verified vendor integration or gain additional permissions. Clients you register by hand keep their separately configured client authentication method.

Canonical component: [Register an OAuth client with DCR or CIMD](/docs/for-ai/guides/oauth-client-registration.md).

## Obtain user consent and validate the OAuth callback

Use the endpoints and resource from [discovery](/docs/for-ai/guides/oauth-discovery.md) and the client ID and exact callback from [registration](/docs/for-ai/guides/oauth-client-registration.md). These steps are identical for DCR and CIMD, REST and MCP; the chosen resource is the transport-specific input.

`resource` is optional. Omitting it selects the canonical REST audience (the authorization-server issuer). For MCP, supply its discovered `/mcp` resource explicitly. Token exchange and refresh can omit `resource` and inherit the audience bound to the authorization code or refresh token. Explicit mismatches are rejected as `invalid_target`.

1. Start the callback handler the client controls. For a loopback callback, bind its listener locally before opening authorization.
2. Generate a cryptographically random PKCE verifier of 43–128 permitted characters. Compute code_challenge = BASE64URL(SHA256(verifier)), without padding. Generate a separate random state and retain both in this authorization attempt.
3. Open the discovered authorization_endpoint with the following query parameters. Percent-encode parameter values; do not append raw callback URLs or scopes into an unescaped query.

```text
client_id=<registered ID or supported CIMD metadata URL>
redirect_uri=<exact registered callback>
response_type=code
scope=<requested subset of the client's accepted scopes>
resource=<chosen canonical REST or MCP resource>
state=<random client state>
code_challenge=<S256 challenge>
code_challenge_method=S256
```

For REST, use the `resource = authorizationServer.issuer` value retained from discovery. Construct the URL rather than writing an alias into a template. This JavaScript fragment assumes `clientId`, `redirectUri` and `acceptedScope` come from your registration response and callback configuration:

```javascript
const base64url = bytes => btoa(String.fromCharCode(...bytes))
  .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
const state = base64url(crypto.getRandomValues(new Uint8Array(32)));
const challenge = base64url(new Uint8Array(await crypto.subtle.digest(
  'SHA-256', new TextEncoder().encode(verifier))));
const authorizationURL = new URL(authorizationServer.authorization_endpoint);
authorizationURL.search = new URLSearchParams({
  client_id: clientId, redirect_uri: redirectUri, response_type: 'code',
  scope: acceptedScope, resource, state,
  code_challenge: challenge, code_challenge_method: 'S256',
}).toString();
// Retain verifier, state and authorizationServer.issuer privately until callback validation.
// Open authorizationURL.href in the user's browser; wait for their consent.
```

The user signs in on Port OS and reviews the requested permissions. Pause for the user; an agent must not approve its own grant, request passwords or manufacture a production sign-in identity. Local functional tests substitute an existing signed fixture identity at this boundary without changing production sign-in.

After approval, the consent page navigates to a one-time Port OS continuation.
That endpoint returns HTTP 302 Found with the exact registered callback in
Location, carrying code, original state and iss. Denial uses the same 302 handoff
with access_denied instead of a code. The authenticated consent fetch returns
200 JSON only for the intermediate continuation; it must be followed by document
navigation, not another fetch. Continuations expire after two minutes and are
single-use. They require no login token and cannot be used to approve consent.

Reject a callback whose state or issuer does not match this attempt. Treat an
error callback as a denied or failed authorization, not a code. Codes and pending
consent expire after ten minutes and are single-use. Do not paste codes,
continuation references or credentials into shared chat or logs. Continue with
[code exchange and token lifecycle](/docs/for-ai/guides/oauth-token-lifecycle.md).

For hosted-client acceptance, preserve the browser network log and approve a
fresh request. Verify the document request to /oauth/authorization-response
returns 302, the next GET reaches the registered client callback, and the client
posts its code and original PKCE verifier to the discovered token endpoint.
Repeat with Deny and verify access_denied without a code. Backend functional and
website browser tests cover these boundaries against an isolated callback;
compatibility with a specific hosted client still requires that live trace.

Canonical component: [Obtain user consent and validate the OAuth callback](/docs/for-ai/guides/oauth-consent-and-callback.md).

## Exchange, refresh and revoke scoped OAuth tokens

Complete [callback validation](/docs/for-ai/guides/oauth-consent-and-callback.md) first. For a public DCR/CIMD client, POST application/x-www-form-urlencoded to the discovered token_endpoint with:

```text
grant_type=authorization_code
client_id=<client ID used for authorization>
code=<validated callback code>
redirect_uri=<the same exact callback>
code_verifier=<this attempt's original verifier>
resource=<the same canonical resource used for authorization>
```

Continue with the same discovery values and verifier from the consent example. `code` below must be from a callback whose `state` and `iss` you validated; abort on any callback `error`:

```javascript
const tokenResponse = await fetch(authorizationServer.token_endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    grant_type: 'authorization_code', client_id: clientId, code,
    redirect_uri: redirectUri, code_verifier: verifier, resource,
  }),
});
if (!tokenResponse.ok) throw new Error('OAuth code exchange failed');
const tokens = await tokenResponse.json(); // Store securely; do not print tokens.
```

Save access_token, refresh_token and returned scope in the connector's secure credential store. Public clients have no client secret. Use Authorization: Bearer <access_token> with REST requests or the MCP HTTP connection, according to that token's resource. A refresh token is never an API credential. [Scopes bound access; resource policies still apply](/docs/for-ai/guides/authorization-rules.md).

### Confidential clients

A client is confidential unless its token_endpoint_auth_method is none. A confidential client must authenticate on code exchange and on refresh, even when it uses PKCE:

- client_secret_post: add client_secret=<secret> to the form body.
- client_secret_basic: send Authorization: Basic with the client ID and secret, and leave them out of the form body.
- private_key_jwt: send client_assertion and client_assertion_type.

Use exactly one method. Missing or wrong credentials return invalid_client: 400 for form credentials, or 401 with WWW-Authenticate: Basic for Basic. Basic and form credentials together return 400 invalid_request. A client without the requested grant returns 400 unauthorized_client. Public clients (none) send no secret and rely on PKCE.

Refresh with grant_type=refresh_token, client_id and refresh_token at token_endpoint; a confidential client also authenticates as above. The resource parameter is optional for code exchange and refresh: omission inherits the existing grant audience; if supplied, it must match the original resource. Scope may stay the same or narrow; it cannot expand. Credentials rotate: store the newly returned refresh token atomically and stop using the previous one. A revoked or reused refresh token must not be retried in a loop. Reauthorize when the grant no longer permits the intended operation.

Revoke by POSTing application/x-www-form-urlencoded token=<refresh_token>&client_id=<client_id> to revocation_endpoint. Revoked grants stop authorizing both access and refresh requests. Removing a local configuration file alone is not server-side revocation.

Read [the token operation](/docs/for-ai/operations/generateToken.md), [revocation operation](/docs/for-ai/operations/revokeOAuthGrant.md), and [connection recovery](/docs/for-ai/guides/troubleshooting.md) for schemas and failures. Verify account access using [first setup](/docs/for-ai/guides/first-setup.md), then perform only the customer's intended task. Dispatch acceptance is distinct from observed device state.

Canonical component: [Exchange, refresh and revoke scoped OAuth tokens](/docs/for-ai/guides/oauth-token-lifecycle.md).

## Set up access rules for Port OS

This guide explains how authorization works in Port OS. After you read this page, you will know how to set up an access control rule that grants a person or an AI permission to use a resource in Port OS.

Port OS uses two checks to decide whether an AI or a person can use a resource. A request must pass both.

1. Token scopes
2. Access control rules

### Token scopes

1. A token scope is a fixed value that names a kind of operation a token may perform. When you connect an AI or an application, you approve the scopes it receives, and the token can never do more than those scopes allow.
2. For example, `endpoint:read` lets the token view your authorized devices and their state. Port OS has a set of token scopes, one for each kind of work. See the scope list in the Authentication section of the [HTTP reference](https://portoperatingsystem.com/api/#authentication) for every scope and what it allows.

A scope sets a ceiling and grants nothing. A scope never shares a device, and owning a device does not override a token that lacks the scope. The scope check runs first, then the access control rules. MCP tools need the same scopes as the REST operation that does the same work.

### Access control rules

1. Access control rules grant permissions on resources, for example to let a person see the state of one of your devices. In this guide you grant Bob permission to see whether your lock is closed.
2. Allow and deny work one way. Port OS denies every request unless a rule allows it. The `effect` of every rule is `ALLOW`; there are no deny rules. To remove access, delete the rule.
3. A rule has four parts: the resource it applies to, the principal it grants access to, the action the principal may take, and conditions on the context of the request. The API names the principal `identity` and the action `operation`.
4. You own your devices, so you can already use them. Rules grant access to other people and AIs.
5. Manage rules as the signed-in owner. The rule operations are not part of the delegated device API, so a token that an AI received through OAuth cannot call them.

| Part | Field | Example |
| --- | --- | --- |
| Resource | `resource` | `port1/principals/example-owner/endpoints/example-lock` |
| Principal | `identity` | `port1/principals/example-bob` |
| Action | `operation` | `port1/systems/zero/operations/endpoint-read` |
| Context | `conditions` | `[]`, a list of up to four conditions |

Port OS identifies principals and resources with ids that start with `port1/`. A principal is `port1/principals/<principal id>`. An endpoint, which is how Port OS names a device, is `port1/principals/<owner's principal id>/endpoints/<endpoint id>`. Copy the full endpoint id from [Your Devices](https://portoperatingsystem.com/dashboard/); device names can repeat. The examples below use obvious placeholder ids: replace `example-owner`, `example-lock` and `example-bob` with real ones.

### Grant Bob read access to the lock

To let Bob see the lock, set the resource to the lock, the principal to Bob, and the action to `endpoint-read`. Reading an endpoint includes its state. Send this request as the signed-in owner with the [upsert access control rule](/docs/for-ai/operations/upsertAccessControlRule.md) operation, `POST /access-control-rules`:

```json
{
  "effect": "ALLOW",
  "operation": "port1/systems/zero/operations/endpoint-read",
  "resource": "port1/principals/example-owner/endpoints/example-lock",
  "identity": "port1/principals/example-bob"
}
```

The response carries the id of the rule and an `ETag` header. The id looks like `port1/principals/example-owner/access-control-rules/example-rule`. Keep it: you need it to delete the rule. After the rule exists, Bob can read the lock.

Bob can do nothing else with the lock. To let him lock and unlock it, grant `port1/systems/zero/operations/endpoints-message-send` the same way. A person who can read a lock cannot read your camera; each resource and action needs its own rule.

### Check that the rule works

Ask Port OS whether Bob is allowed, with the [evaluate access control rule](/docs/for-ai/operations/evaluateAccessControlRule.md) operation, `POST /access-control-rules/evaluate`. You can evaluate another principal's access on a resource when you may grant that access yourself. All four of `operation`, `requesterContext`, `resourceContext` and `entities` are required; `entities` may be empty.

```json
{
  "operation": "port1/systems/zero/operations/endpoint-read",
  "requesterContext": {
    "requesterId": "port1/principals/example-bob"
  },
  "resourceContext": {
    "resourceId": "port1/principals/example-owner/endpoints/example-lock"
  },
  "entities": []
}
```

The response is `{"result": "ALLOW"}` when a rule permits the request and `{"result": "DENY"}` when none does. You can also list your rules with [get access control rules](/docs/for-ai/operations/getAccessControlRules.md), `GET /access-control-rules`, and filter by `resource`, `identity` or `operation`. To remove the access, call [delete access control rule](/docs/for-ai/operations/deleteAccessControlRule.md) with the rule id as the path, for example `DELETE /port1/principals/example-owner/access-control-rules/example-rule`.

### Narrow a rule with conditions

Now make the rule harder to misuse. Conditions test the context of the request, and a rule applies only when every one of its conditions matches. Listing several conditions therefore combines them with AND; there is no OR. Each condition has a `key`, the only `comparator` `EQUALS`, and a `value`. A key may appear once per rule. The keys are:

| Key | Matches | Value |
| --- | --- | --- |
| `TARGET_OPERATION` | The action a rule being written would grant | An operation id, such as `port1/systems/zero/operations/endpoint-read` |
| `TARGET_IDENTITY_KIND` | Whether a rule being written names one principal or a pattern | `EXACT` or `WILDCARD` |
| `AUTH_VARIANT` | The authorization variant being used to link an account | A lowercase id, such as `customer-oauth` |
| `REGIONALIZATION` | The regionalization of the account being linked | A lowercase id, such as `global` |

Conditions are accepted on only three actions. `access-control-rule-write` and `access-control-rule-delete` take all four keys. `plugin-establish-link` takes `AUTH_VARIANT`, which it requires, and `REGIONALIZATION`. A rule for any other action, such as `endpoint-read`, is rejected with a 400 error if it carries a condition.

Conditions cannot test the time of the request, so a rule cannot expire by itself. To give Bob access for a few days, create the rule now and delete it when the time is up.

As an example, say first that Bob can read the lock, which is the rule you created above. Now you want a second step: let Bob share the lock, but only read access, and only with one named person at a time. Bob should not be able to give anyone the right to unlock it, and he should not be able to share it with everyone.

Sharing means writing a rule, so grant Bob `access-control-rule-write` on the lock. Add two conditions to limit which rules he may write. `TARGET_OPERATION` is `endpoint-read`, so Bob can create rules only for reading. `TARGET_IDENTITY_KIND` is `EXACT`, so every rule Bob creates must name one principal and never a pattern. Both conditions must match, so this is an AND:

```json
{
  "effect": "ALLOW",
  "operation": "port1/systems/zero/operations/access-control-rule-write",
  "resource": "port1/principals/example-owner/endpoints/example-lock",
  "identity": "port1/principals/example-bob",
  "conditions": [
    {
      "key": "TARGET_OPERATION",
      "comparator": "EQUALS",
      "value": "port1/systems/zero/operations/endpoint-read"
    },
    {
      "key": "TARGET_IDENTITY_KIND",
      "comparator": "EQUALS",
      "value": "EXACT"
    }
  ]
}
```

To check it, evaluate `access-control-rule-write` for Bob with an `operationContext` that describes the rule he wants to write. `{"targetOperation": "port1/systems/zero/operations/endpoint-read", "targetIdentityKind": "EXACT"}` returns `ALLOW`. Changing `targetIdentityKind` to `WILDCARD` returns `DENY`.

### When a request is denied

| What you see | What it means | What to do |
| --- | --- | --- |
| 401, or an expired or revoked token | The token is not valid | Sign in again, or renew the token |
| 403 `insufficient_scope` | The token lacks a scope, and the error names it | Ask the person to approve the scope. An MCP connection approved before a scope existed must be approved again |
| 403 or `DENY` on a device the token can otherwise see | A scope allows the operation but no rule does | The owner creates the rule for that resource and action |
| 400 saying rules support only the `ALLOW` effect | The request used `effect` `DENY` | Remove the rule instead |
| 400 about a condition | The action does not take conditions, or the key or value is invalid | Use a condition from the table above on a supported action |
| 412 `PRECONDITION_FAILED` | The `If-Match` etag is stale | Read the rule again and retry |

Never fix a denial by switching principals or by requesting unrestricted credentials. An authorized light does not imply camera access, and a generic power-capable plug is not automatically a light. For a group request, evaluate each selected target and report denied or unresolved members separately. Keep identifiers of resources the caller cannot see out of diagnostics. A provider sign-in failure that needs the account relinked is not an access rule denial; see [troubleshooting](/docs/for-ai/guides/troubleshooting.md).

For the exact request and response schemas, see the [operation pages](/docs/for-ai/operations/index.md) and the [machine-readable authorization metadata](/docs/references/authorization.yaml).

Canonical component: [Set up access rules for Port OS](/docs/for-ai/guides/authorization-rules.md).

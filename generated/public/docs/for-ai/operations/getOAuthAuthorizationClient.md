# getOAuthAuthorizationClient

GET `/oauth/authorization-request/client`

Read the application name before signing in

Returns only the registration display identity from an unexpired, unused pending
authorization request. The request is not consumed. No account, callback, scopes,
state, PKCE or authorization response data is exposed. Client names are unverified
registration claims. Full consent details and approval still require account sign-in.


## Authorization

```yaml
path: /oauth/authorization-request/client
runtimePath: /oauth/authorization-request/client
method: GET
operationId: getOAuthAuthorizationClient
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /oauth/authorization-request/client
get:
  operationId: getOAuthAuthorizationClient
  tags:
    - OAuth flows
  summary: Read the application name before signing in
  description: |
    Returns only the registration display identity from an unexpired, unused pending
    authorization request. The request is not consumed. No account, callback, scopes,
    state, PKCE or authorization response data is exposed. Client names are unverified
    registration claims. Full consent details and approval still require account sign-in.
  security: []
  x-portos-delegated: false
  x-portos-resource-permission: false
  parameters:
    - in: query
      name: request_id
      required: true
      schema:
        type: string
      description: Opaque pending authorization request identifier from the browser handoff.
  responses:
    '200':
      description: Application display identity. The response is not cacheable.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/OAuthAuthorizationClient.json
          example:
            client_id: dcr_example
            client_name: Example application
    '400':
      description: Invalid, expired or consumed authorization request.
```

## Linked components

- [OAuthAuthorizationClient.json](/docs/references/schemas/OAuthAuthorizationClient.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).

# beginOAuthAuthorization

GET `/oauth/authorize`

Open user consent for a resource-bound public client

Browser entry for registered DCR or CIMD clients. Redirects to the
sign-in and consent UI. The client must start its registered callback listener
first, generate random state and an S256 challenge, and wait for the user.
Validate callback state and iss before exchanging the code. A CIMD client_id
is an HTTPS, non-loopback URL of a metadata document that the server fetches
(size-limited). The document must repeat the URL as client_id, name the client,
list HTTPS redirect_uris that pass the server's redirect rules, and declare
either public authentication (none) or private_key_jwt with an RS256 or ES256
signing algorithm and an HTTPS jwks_uri. The redirect_uri you send must be one
of the listed redirect_uris. Any other metadata is rejected with invalid_client.
There is no per-deployment allowlist of CIMD client URLs.


## Authorization

```yaml
path: /oauth/authorize
runtimePath: /oauth/authorize
method: GET
operationId: beginOAuthAuthorization
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /oauth/authorize
get:
  operationId: beginOAuthAuthorization
  tags:
    - OAuth flows
  security: []
  x-portos-resource-permission: false
  summary: Open user consent for a resource-bound public client
  description: |
    Browser entry for registered DCR or CIMD clients. Redirects to the
    sign-in and consent UI. The client must start its registered callback listener
    first, generate random state and an S256 challenge, and wait for the user.
    Validate callback state and iss before exchanging the code. A CIMD client_id
    is an HTTPS, non-loopback URL of a metadata document that the server fetches
    (size-limited). The document must repeat the URL as client_id, name the client,
    list HTTPS redirect_uris that pass the server's redirect rules, and declare
    either public authentication (none) or private_key_jwt with an RS256 or ES256
    signing algorithm and an HTTPS jwks_uri. The redirect_uri you send must be one
    of the listed redirect_uris. Any other metadata is rejected with invalid_client.
    There is no per-deployment allowlist of CIMD client URLs.
  parameters:
    - in: query
      name: client_id
      required: true
      schema:
        type: string
      description: The client_id of the requested resource.
    - in: query
      name: redirect_uri
      required: true
      schema:
        type: string
        format: uri
      description: The redirect_uri of the requested resource.
    - in: query
      name: response_type
      required: true
      schema:
        type: string
        x-enum-exempt: OAuth 2.0 response_type is the externally defined case-sensitive value code (RFC 6749).
        enum:
          - code
      description: The response_type of the requested resource.
    - in: query
      name: scope
      required: true
      schema:
        type: string
      description: The scope of the requested resource.
    - in: query
      name: state
      required: true
      schema:
        type: string
      description: The state of the requested resource.
    - in: query
      name: resource
      required: false
      schema:
        type: string
        format: uri
      description: Canonical issuer for REST or issuer/mcp for MCP. Omission defaults to REST.
    - in: query
      name: code_challenge
      required: true
      schema:
        type: string
      description: The code_challenge of the requested resource.
    - in: query
      name: code_challenge_method
      required: true
      schema:
        type: string
        enum:
          - S256
      description: The code_challenge_method of the requested resource.
  responses:
    '302':
      description: Navigate to sign-in and pending consent.
      headers:
        Location:
          schema:
            type: string
            format: uri
    '400':
      description: Invalid or unsupported OAuth request.
  x-portos-delegated: false
```

## Linked components

This operation uses inline schemas.

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).

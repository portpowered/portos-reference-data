# Port OS API catalog: compact reference

For a new connection, read [authentication and DCR/CIMD](/docs/for-ai/guides/authentication-and-dcr.md), then [the REST quickstart](/docs/for-ai/guides/quickstart.md). Registration grants no device access. Discover the issuer and endpoints; choose REST or MCP before consent, use PKCE, validate the callback, then exchange its code. REST uses the issuer as its OAuth resource; MCP uses its /mcp resource.

Operation scopes and resource permissions both apply. [Authorization rules](/docs/for-ai/guides/authorization-rules.md) explain consent, sharing, evaluation and denial. Bearer-session alternatives describe signed-in user sessions; they do not bypass delegated-token scopes.

This index lists public operations, parameter names and top-level JSON keys. Required, conditional and nested fields remain in each linked operation/schema contract. Read only the contract needed for your next request. [Capability index](/docs/for-ai/capability-interfaces.md).

To request the complete rendered catalog, fetch `/api/?full=1` with an HTML-compatible Accept header. [Full OpenAPI YAML](/docs/references/openapi.yaml) is available for comprehensive lookup and SDK generation.

| Operation contract | OAuth scopes / conditional scopes | Parameters | Top-level JSON body keys |
| --- | --- | --- | --- |
| [GET /.well-known/jwks.json](/docs/for-ai/operations/getJWKS.md) | Public | — | — |
| [GET /.well-known/oauth-authorization-server](/docs/for-ai/operations/getOAuthAuthorizationServerMetadata.md) | Public | — | — |
| [GET /.well-known/oauth-protected-resource](/docs/for-ai/operations/getOAuthProtectedResourceMetadata.md) | Public | — | — |
| [GET /.well-known/oauth-protected-resource/mcp](/docs/for-ai/operations/getMCPOAuthProtectedResourceMetadata.md) | Public | — | — |
| [GET /.well-known/oauth-protected-resource/mcp/typed](/docs/for-ai/operations/getTypedMCPOAuthProtectedResourceMetadata.md) | Public | — | — |
| [DELETE /{namespace}/{principalType}/{principalId}/access-control-rules/{ruleId}](/docs/for-ai/operations/deleteAccessControlRule.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:ruleId (required), query:reason, header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}](/docs/for-ai/operations/getEndpointGroup.md) | group:read | path:namespace (required), path:principalType (required), path:principalId (required), path:groupId (required), query:expand, query:forceDeviceAttributeQuery | — |
| [DELETE /{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}](/docs/for-ai/operations/deleteEndpointGroup.md) | group:manage | path:namespace (required), path:principalType (required), path:principalId (required), path:groupId (required), header:If-Match (required), header:Idempotency-Key (required), query:providerSync | — |
| [GET /{namespace}/{principalType}/{principalId}/group-routes/{groupId}](/docs/for-ai/operations/getEndpointGroupRoute.md) | group:read | path:namespace (required), path:principalType (required), path:principalId (required), path:groupId (required) | — |
| [DELETE /{namespace}/{principalType}/{principalId}/group-routes/{groupId}](/docs/for-ai/operations/deleteGroupRoute.md) | group:manage | header:If-Match (required), header:Idempotency-Key (required), path:namespace (required), path:principalType (required), path:principalId (required), path:groupId (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}](/docs/for-ai/operations/getOAuthClient.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), query:expand | — |
| [DELETE /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}](/docs/for-ai/operations/deleteOAuthClient.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets](/docs/for-ai/operations/listOAuthClientSecrets.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), query:nextToken, query:maxResults | — |
| [POST /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets](/docs/for-ai/operations/upsertOAuthClientSecret.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), header:Idempotency-Key (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}](/docs/for-ai/operations/getOAuthClientSecret.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), path:secretId (required) | — |
| [DELETE /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}](/docs/for-ai/operations/deleteOAuthClientSecret.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:clientId (required), path:secretId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/plugins/{pluginId}](/docs/for-ai/operations/getPlugin.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:pluginId (required) | — |
| [DELETE /{namespace}/{principalType}/{principalId}/plugins/{pluginId}](/docs/for-ai/operations/deletePlugin.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:pluginId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [DELETE /{namespace}/{principalType}/{principalId}/secrets/{secretId}](/docs/for-ai/operations/deleteSecret.md) | OAuth (no scope) | path:namespace (required), path:principalType (required), path:principalId (required), path:secretId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}](/docs/for-ai/operations/getSubscription.md) | subscription:read | path:namespace (required), path:principalType (required), path:principalId (required), path:subscriptionId (required), query:expand | — |
| [DELETE /{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}](/docs/for-ai/operations/deleteSubscription.md) | subscription:write | header:Idempotency-Key (required), header:If-Match (required), path:namespace (required), path:principalType (required), path:principalId (required), path:subscriptionId (required) | — |
| [GET /{namespace}/{principalType}/{principalId}/tokens/{tokenId}](/docs/for-ai/operations/getToken.md) | OAuth (no scope) | path:tokenId (required), path:namespace (required), path:principalType (required), path:principalId (required) | — |
| [DELETE /{namespace}/{principalType}/{principalId}/tokens/{tokenId}](/docs/for-ai/operations/deleteToken.md) | OAuth (no scope) | path:tokenId (required), path:namespace (required), path:principalType (required), path:principalId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /access-control-rule-audit-entries](/docs/for-ai/operations/getAccessControlRuleAudit.md) | OAuth (no scope) | query:ruleId, query:actorPrincipal, query:resource, query:operation, query:since, query:until, query:nextToken, query:maxResults | — |
| [GET /access-control-rules](/docs/for-ai/operations/getAccessControlRules.md) | OAuth (no scope) | query:owner, query:id, query:operation, query:resource, query:identity, query:nextToken, query:maxResults, query:expand | — |
| [POST /access-control-rules](/docs/for-ai/operations/upsertAccessControlRule.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | conditions, effect, id, identity, operation, reason, resource |
| [POST /access-control-rules/evaluate](/docs/for-ai/operations/evaluateAccessControlRule.md) | OAuth (no scope) | — | entities, operation, operationContext, requesterContext, resourceContext |
| [GET /auth-link-client-credentials](/docs/for-ai/operations/listAuthLinkClientCredentials.md) | OAuth (no scope) | query:pluginId (required), query:maxResults, query:nextToken | — |
| [POST /auth-link-drafts](/docs/for-ai/operations/upsertAuthLinkDraft.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | authorizationVariantId, id, oauthClient, pluginId, providerConfiguration, regionalizationId |
| [GET /auth-links](/docs/for-ai/operations/listAuthLinks.md) | OAuth (no scope) | query:status, query:pluginId, query:expand, query:nextToken, query:maxResults | — |
| [POST /auth-links](/docs/for-ai/operations/upsertAuthLink.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | authLink, credentials |
| [GET /auth-links/{id}](/docs/for-ai/operations/getAuthLink.md) | OAuth (no scope) | path:id (required) | — |
| [DELETE /auth-links/{id}](/docs/for-ai/operations/deleteAuthLink.md) | OAuth (no scope) | path:id (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [POST /auth/device-authorization](/docs/for-ai/operations/deviceAuthorize.md) | See session/security contract | — | client_id, resource, scope |
| [POST /auth/revoke](/docs/for-ai/operations/revokeOAuthGrant.md) | Public | — | client_id, token |
| [POST /auth/token](/docs/for-ai/operations/generateToken.md) | Public | — | audience, client_assertion, client_assertion_type, client_id, client_secret, code, code_verifier, device_code, grant_type, redirect_uri, refresh_token, requested_token_type, resource, scope, subject_token, subject_token_type |
| [GET /endpoint-groups](/docs/for-ai/operations/listEndpointGroups.md) | group:read | query:enablement, query:owner, query:id, query:nextToken, query:maxResults, query:expand, query:forceDeviceAttributeQuery | — |
| [POST /endpoint-groups](/docs/for-ai/operations/upsertEndpointGroup.md) | group:manage | header:Idempotency-Key (required), header:If-Match | item, providerSync |
| [POST /endpoint-groups-manage](/docs/for-ai/operations/upsertEndpointGroupsBatch.md) | group:manage | header:Idempotency-Key | operations, validateOnly |
| [POST /endpoint-query](/docs/for-ai/operations/endpointQuery.md) | endpoint:read; groupId: group:read | — | expand, forceDeviceQuery, includeChildEndpoints, paginationContext, query |
| [GET /endpoint-simulators](/docs/for-ai/operations/listSimulators.md) | See session/security contract | query:owner, query:maxResults, query:nextToken, query:expand | — |
| [POST /endpoint-simulators](/docs/for-ai/operations/upsertSimulator.md) | See session/security contract | header:Idempotency-Key (required), header:If-Match | configuration, device_type, id, name |
| [GET /endpoint-simulators/{id}](/docs/for-ai/operations/getSimulator.md) | See session/security contract | path:id (required) | — |
| [DELETE /endpoint-simulators/{id}](/docs/for-ai/operations/deleteSimulator.md) | See session/security contract | path:id (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /endpoints](/docs/for-ai/operations/listEndpoints.md) | endpoint:read | query:enablement, query:owner, query:id, query:type, query:serialNumber, query:nextToken, query:maxResults, query:expand, query:includeChildEndpoints, query:forceDeviceAttributeQuery | — |
| [POST /endpoints](/docs/for-ai/operations/upsertEndpoint.md) | endpoint:write | header:Idempotency-Key (required), header:If-Match | enablement, id, name, type |
| [POST /endpoints-manage](/docs/for-ai/operations/upsertEndpointsBatch.md) | endpoint:write | header:Idempotency-Key (required) | operations |
| [GET /endpoints/{id}](/docs/for-ai/operations/getEndpoint.md) | endpoint:read | path:id (required) | — |
| [DELETE /endpoints/{id}](/docs/for-ai/operations/deleteEndpoint.md) | endpoint:write | path:id (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /group-routes](/docs/for-ai/operations/listGroupRoutes.md) | group:read | query:owner, query:nextToken, query:maxResults, query:expand | — |
| [POST /message-requests](/docs/for-ai/operations/upsertMessageRequest.md) | message:send | header:Idempotency-Key (required) | message, responseType, target |
| [GET /message-requests/{id}](/docs/for-ai/operations/getMessageRequest.md) | message:send | path:id (required), header:If-None-Match, header:Prefer | — |
| [GET /message-requests/{id}/hold](/docs/for-ai/operations/getMessageRequestHold.md) | message:send | path:id (required) | — |
| [POST /messages](/docs/for-ai/operations/sendMessage.md) | message:send | header:Idempotency-Key (required) | context, header, payload, target |
| [GET /oauth-clients](/docs/for-ai/operations/listOAuthClients.md) | OAuth (no scope) | query:owner, query:nextToken, query:maxResults, query:expand | — |
| [POST /oauth-clients](/docs/for-ai/operations/upsertOAuthClient.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | allowedOrigins, clientName, clientSecret, clientUri, contacts, grantTypes, id, jwks, jwksUri, logoUri, policyUri, redirectUris, requiresPkce, responseTypes, scopes, softwareId, softwareVersion, tokenEndpointAuthMethod, tokenEndpointAuthSigningAlg, tosUri |
| [GET /oauth/authorization-request](/docs/for-ai/operations/getPendingOAuthConsent.md) | See session/security contract | query:request_id (required) | — |
| [GET /oauth/authorization-request/client](/docs/for-ai/operations/getOAuthAuthorizationClient.md) | Public | query:request_id (required) | — |
| [GET /oauth/authorization-response](/docs/for-ai/operations/deliverOAuthAuthorizationResponse.md) | Public | query:request_id (required) | — |
| [GET /oauth/authorize](/docs/for-ai/operations/beginOAuthAuthorization.md) | Public | query:client_id (required), query:redirect_uri (required), query:response_type (required), query:scope (required), query:state (required), query:resource, query:code_challenge (required), query:code_challenge_method (required) | — |
| [POST /oauth/authorize](/docs/for-ai/operations/completeOAuthConsent.md) | See session/security contract | — | approved, request_id, scope |
| [POST /oauth/register](/docs/for-ai/operations/registerDynamicOAuthClient.md) | Public | — | client_name, client_uri, grant_types, redirect_uris, response_types, scope, software_id, software_statement, software_version, token_endpoint_auth_method |
| [POST /plugin-auth-code-exchanges](/docs/for-ai/operations/upsertPluginAuthCodeExchange.md) | endpoint:write | header:Idempotency-Key (required) | authLinkId, authorizationVariantId, pluginAuthenticationData, pluginId, principalId, regionalizationId |
| [GET /plugins](/docs/for-ai/operations/listPlugins.md) | OAuth (no scope) | query:expand, query:id, query:nextToken, query:maxResults | — |
| [POST /plugins](/docs/for-ai/operations/upsertPlugin.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | applePushNotificationSecret, connection, manifestDocument, plugin, secretReferenceId |
| [GET /principals](/docs/for-ai/operations/listPrincipals.md) | OAuth (no scope) | query:owner, query:id, query:expand, query:nextToken, query:maxResults | — |
| [POST /principals](/docs/for-ai/operations/upsertPrincipal.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | item |
| [GET /principals/{principalId}](/docs/for-ai/operations/getPrincipal.md) | OAuth (no scope) | path:principalId (required) | — |
| [DELETE /principals/{principalId}](/docs/for-ai/operations/deletePrincipal.md) | OAuth (no scope) | path:principalId (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /relationships](/docs/for-ai/operations/listRelationships.md) | group:read | query:owner, query:groupId, query:routeId, query:endpointId, query:vertexId, query:parentId, query:type, query:nextToken, query:maxResults, query:expand | — |
| [GET /relay-credentials](/docs/for-ai/operations/getRelayCredentials.md) | OAuth (no scope) | — | — |
| [GET /relay-tunnel](/docs/for-ai/operations/getRelayTunnel.md) | OAuth (no scope) | — | — |
| [GET /routes](/docs/for-ai/operations/getRoutes.md) | endpoint:read | query:owner, query:expand, query:nextToken, query:maxResults | — |
| [POST /routes](/docs/for-ai/operations/upsertRoute.md) | endpoint:write | header:Idempotency-Key (required), header:If-Match | authLinkId, endpointId, id, name, pluginId, pluginRouteId |
| [POST /routes-manage](/docs/for-ai/operations/upsertRoutesBatch.md) | See session/security contract | header:Idempotency-Key (required) | operations |
| [GET /routes/{id}](/docs/for-ai/operations/getRoute.md) | endpoint:read | path:id (required) | — |
| [DELETE /routes/{id}](/docs/for-ai/operations/deleteRoute.md) | endpoint:write | path:id (required), header:Idempotency-Key (required), header:If-Match (required) | — |
| [GET /secrets](/docs/for-ai/operations/listSecrets.md) | OAuth (no scope) | query:id, query:owner, query:nextToken, query:maxResults, query:expand | — |
| [POST /secrets](/docs/for-ai/operations/upsertSecret.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | secret |
| [GET /subscriptions](/docs/for-ai/operations/listSubscriptions.md) | subscription:read | query:id, query:owner, query:expand, query:nextToken, query:maxResults | — |
| [POST /subscriptions](/docs/for-ai/operations/upsertSubscription.md) | subscription:write | header:Idempotency-Key (required), header:If-Match | subscription |
| [GET /tokens](/docs/for-ai/operations/listTokens.md) | OAuth (no scope) | query:nextToken, query:maxResults, query:expand | — |
| [POST /tokens](/docs/for-ai/operations/upsertToken.md) | OAuth (no scope) | header:Idempotency-Key (required), header:If-Match | expires_in, id, label, purpose, scope, subject |

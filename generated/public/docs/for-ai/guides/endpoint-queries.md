# Query endpoints

A query finds the endpoints you want in one request. Use it to list your lights, the devices in a room, or every device that can do something. Then send a command to what it found.

You need a token with the `endpoint:read` scope. To send commands you also need `message:send`. For a quick token, read [How to use REST APIs](https://portoperatingsystem.com/docs/guides/how-to-use-the-port-os-restful-api/).

## Send a query

POST the query to `/endpoint-query`. This one finds your lights:

```json
{
  "query": { "match": { "key": "type", "value": "LIGHT" } },
  "paginationContext": { "maxResults": 10 }
}
```

```bash
curl -X POST https://api.portoperatingsystem.com/endpoint-query \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query": {"match": {"key": "type", "value": "LIGHT"}}, "paginationContext": {"maxResults": 10}}'
```

The response lists the matches in `results`. Each result is an endpoint with its ID, name, type and interfaces.

An empty query, `{"query": {}}`, lists the enabled endpoints you own.

## What you can match

A `match` compares one key with one exact value. Values are exact strings, so `"light"` does not match `"LIGHT"`.

| Key | Matches |
| --- | --- |
| `id` | One endpoint ID |
| `name` | The endpoint's name |
| `type` | The device type, such as `LIGHT`, `SPEAKER` or `CAMERA` |
| `interfaces` | An interface the endpoint declares, such as `port1/systems/zero/capability-interfaces/power` |
| `groupId` | Members of one group. Delegated OAuth tokens also need `group:read` |
| `ownerId` | The account that owns the endpoint |
| `manufacturer`, `model`, `serialNumber` | Device details the provider reports |
| `enablement` | `ENABLED` or `DISABLED` |

Comparisons, patterns, free text and unknown keys return 400. A query can nest up to eight levels and hold up to 64 nodes.

## Combine filters

Use `and`, `or` and `not` to combine matches. This query finds the lights in one room:

```json
{
  "query": {
    "and": [
      { "match": { "key": "groupId", "value": "port1/principals/user123/endpoint-groups/kitchen" } },
      { "match": { "key": "type", "value": "LIGHT" } }
    ]
  }
}
```

This one finds every endpoint that can be switched on and off, except speakers:

```json
{
  "query": {
    "and": [
      { "match": { "key": "interfaces", "value": "port1/systems/zero/capability-interfaces/power" } },
      { "not": { "match": { "key": "type", "value": "SPEAKER" } } }
    ]
  }
}
```

Read a group's ID from [Group endpoints](/docs/for-ai/guides/endpoint-groups.md). Read the interface names in the [capability reference](https://portoperatingsystem.com/docs/reference/capabilities/).

## Read current state

Add `"expand": ["interfaces.attributes"]` to get each endpoint's reported state, such as power or brightness. Add `"forceDeviceQuery": true` to ask the devices for fresh values first:

```json
{
  "query": { "match": { "key": "type", "value": "LIGHT" } },
  "expand": ["interfaces.attributes"],
  "forceDeviceQuery": true
}
```

Each attribute has a `sampledAt` time and a freshness. A provider may answer with its last known value, which comes back as `STALE`.

## Page through results

A page holds up to 100 endpoints. Set a smaller page with `paginationContext.maxResults`. When the response has a `nextToken`, send the same request again with that token:

```json
{
  "query": { "match": { "key": "type", "value": "LIGHT" } },
  "paginationContext": { "maxResults": 10, "nextToken": "NEXT_TOKEN_FROM_THE_LAST_PAGE" }
}
```

Keep the query, page size and other settings the same. Follow `nextToken` until it is gone, even past an empty page. A token expires after 15 minutes. If it does, start again without one.

## What a query leaves out

- Disabled endpoints, unless your query matches on `enablement`.
- Parts of a device, such as each cavity of an oven. Send `"includeChildEndpoints": true` to include them.
- Endpoints owned by others, unless you match on their `ownerId`, a `groupId` or exact IDs. You still need read access to each one.

## Send a command to what you found

Send the IDs you found to `/message-requests`. List them in the target's query. This request turns off two lights:

```json
{
  "target": {
    "query": {
      "or": [
        { "match": { "key": "id", "value": "port1/principals/user123/endpoints/hall-light" } },
        { "match": { "key": "id", "value": "port1/principals/user123/endpoints/desk-light" } }
      ]
    }
  },
  "message": {
    "header": {
      "namespace": "port1/systems/zero/capability-interfaces/power",
      "name": "turn-off",
      "version": "1.0"
    },
    "body": {}
  },
  "responseType": "SYNC"
}
```

Send an `Idempotency-Key` header with every command, and reuse it only to retry the same command. Read [How to send commands to an endpoint and read its events](/docs/for-ai/guides/events-and-capabilities.md) for the messages each device takes.

AI clients use the same expression through the MCP `endpoint_query` tool.

## References

1. [Endpoint query operation](/docs/for-ai/operations/endpointQuery.md)
2. [Send message operation](/docs/for-ai/operations/upsertMessageRequest.md)
3. [Group endpoints](/docs/for-ai/guides/endpoint-groups.md)
4. [Capability reference](https://portoperatingsystem.com/docs/reference/capabilities/)

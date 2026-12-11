# Group endpoints

A group is a set of endpoints, such as the lights in a room. Use groups to control many devices with one command, or to find the devices in a room with a query.

Some groups come from your providers, such as Philips Hue rooms. Port OS keeps them in step with the provider when it can. You can also make your own.

You need a token with `group:read` to read groups and `group:manage` to change them. To control a group you also need `message:send`.

## List your groups

```bash
curl https://api.portoperatingsystem.com/endpoint-groups \
  -H "Authorization: Bearer $TOKEN"
```

Each result has an `id`, a `name`, its `memberEndpointIds` and an `etag`. Keep the `etag`: every change to a group sends the one you last read. Add `?id=<group id>` to read one group.

## Create a group

POST the whole group to `/endpoint-groups`. Leave out `id` to create one. Send a new `Idempotency-Key` header, and reuse it only to retry the same request.

```json
{
  "item": {
    "name": { "type": "PLAIN", "value": "Kitchen lights" },
    "memberEndpointIds": [
      "port1/principals/user123/endpoints/counter-light",
      "port1/principals/user123/endpoints/ceiling-light"
    ],
    "enablement": "ENABLED"
  }
}
```

```bash
curl -X POST https://api.portoperatingsystem.com/endpoint-groups \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d @kitchen-group.json
```

The response has the new group in `item`, a `status` such as `APPLIED`, and any `errors`.

## Change members

Use `/endpoint-groups-manage` to add, remove or move members, or to rename a group. Each operation names the group and the `etag` you last read. If the group changed since then, the request fails, so read it again and retry.

```json
{
  "operations": [
    {
      "requestId": "add-pendant",
      "operation": "ADD_MEMBERS",
      "groupId": "port1/principals/user123/endpoint-groups/kitchen",
      "etag": "\"4\"",
      "memberEndpointIds": ["port1/principals/user123/endpoints/pendant-light"]
    },
    {
      "requestId": "rename-kitchen",
      "operation": "SET_NAME",
      "groupId": "port1/principals/user123/endpoint-groups/kitchen",
      "etag": "\"4\"",
      "name": { "type": "PLAIN", "value": "Kitchen" }
    }
  ]
}
```

One request can hold up to 20 operations. They all apply together, or the request fails before any provider is called. Each result has the `requestId` you sent and its own status.

Add `"validateOnly": true` to see what would happen without changing anything:

```json
{
  "validateOnly": true,
  "operations": [
    {
      "requestId": "remove-desk",
      "operation": "REMOVE_MEMBERS",
      "groupId": "port1/principals/user123/endpoint-groups/office",
      "etag": "\"2\"",
      "memberEndpointIds": ["port1/principals/user123/endpoints/desk-light"]
    }
  ]
}
```

## Control a whole group

Send one message to the group. Port OS delivers it to the members, through a provider's own group where it can.

```json
{
  "target": { "type": "GROUP", "id": "port1/principals/user123/endpoint-groups/kitchen" },
  "message": {
    "header": {
      "namespace": "port1/systems/zero/capability-interfaces/power",
      "name": "turn-on",
      "version": "1.0"
    },
    "body": {}
  },
  "responseType": "SYNC"
}
```

POST it to `/message-requests` with an `Idempotency-Key`. The result reports each member on its own, so check which ones took the command.

To act on only some members, such as the lights in a room, [query the group](/docs/for-ai/guides/endpoint-queries.md) by `groupId` and `type`.

## Provider groups

A change to a group also tries to change the matching provider group, such as a Hue room. `providerSync` on each operation picks how:

| Value | What happens |
| --- | --- |
| `BEST_EFFORT` | The default. Port OS asks the provider first and saves your change even if the provider fails. |
| `FAIL_ON_PROVIDER_ERROR` | The change fails if a provider that supports it fails. |
| `PORTOS_ONLY` | Only Port OS changes. The provider group stays as it is. |

Read [Sync provider groups](/docs/for-ai/guides/provider-group-sync.md) before you merge groups or move members between provider groups.

## Delete a group

Send `DELETE` to the group's ID with the `If-Match` header set to its `etag` and an `Idempotency-Key`. Deleting a group never deletes its devices.

AI clients do the same through the MCP `group_query` and `group_manage` tools.

## References

1. [List endpoint groups operation](/docs/for-ai/operations/listEndpointGroups.md)
2. [Create or update a group operation](/docs/for-ai/operations/upsertEndpointGroup.md)
3. [Manage endpoint groups operation](/docs/for-ai/operations/upsertEndpointGroupsBatch.md)
4. [Send message operation](/docs/for-ai/operations/upsertMessageRequest.md)
5. [Query endpoints](/docs/for-ai/guides/endpoint-queries.md)
6. [Sync provider groups](/docs/for-ai/guides/provider-group-sync.md)

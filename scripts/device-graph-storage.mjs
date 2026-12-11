import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';

export const deviceGraphShardBytes = 8 * 1024 * 1024;
export const deviceGraphManifestBytes = 1024 * 1024;
export const deviceGraphSections = ['nodes', 'edges', 'aliases', 'idAliases', 'sourceCoverage'];
const arraySections = new Set(['nodes', 'edges']);
const format = 'PORT_OS_DEVICE_GRAPH_MANIFEST';
const encode = value => `${JSON.stringify(value)}\n`;
const byteLength = value => Buffer.byteLength(value, 'utf8');
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const exactKeys = (value, keys) => object(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));

/** All logical sections are retained; unfamiliar fields fail rather than disappear. */
export function deviceGraphFiles(graph, { maxShardBytes = deviceGraphShardBytes } = {}) {
  if (!Number.isInteger(maxShardBytes) || maxShardBytes < 128 || maxShardBytes > deviceGraphShardBytes) throw new Error('Invalid device graph shard byte limit');
  if (!exactKeys(graph, ['version', ...deviceGraphSections]) || graph.version !== 1) throw new Error('Device graph storage requires the complete logical version 1 graph');
  const manifest = { version: 2, format, graphVersion: 1, maxShardBytes, counts: {}, shards: [] }, files = {};
  for (const section of deviceGraphSections) {
    const values = graph[section];
    if (arraySections.has(section) ? !Array.isArray(values) : !object(values)) throw new Error(`Invalid device graph section ${section}`);
    const entries = arraySections.has(section) ? values : Object.entries(values);
    manifest.counts[section] = entries.length;
    let parts = [], bytes = byteLength(encode({ version: 1, section, items: [] })), number = 0;
    const flush = () => {
      if (!parts.length) return;
      const name = `graph/${section}/${String(++number).padStart(4, '0')}.json`;
      const content = `{"version":1,"section":${JSON.stringify(section)},"items":[${parts.join(',')}]}\n`;
      files[name] = content;
      manifest.shards.push({ section, path: name, count: parts.length, bytes: byteLength(content) });
      parts = []; bytes = byteLength(encode({ version: 1, section, items: [] }));
    };
    for (const entry of entries) {
      const text = JSON.stringify(entry), size = byteLength(text);
      if (size + byteLength(encode({ version: 1, section, items: [] })) > maxShardBytes) throw new Error(`A ${section} graph entry exceeds the ${maxShardBytes}-byte shard limit; no facts were omitted`);
      if (bytes + size + Number(parts.length > 0) > maxShardBytes) flush();
      bytes += size + Number(parts.length > 0); parts.push(text);
    }
    flush();
  }
  files['graph.json'] = encode(manifest);
  if (byteLength(files['graph.json']) > deviceGraphManifestBytes) throw new Error('Device graph manifest exceeds its 1 MiB bound');
  return { manifest, files };
}

function validateManifest(manifest) {
  if (!exactKeys(manifest, ['version', 'format', 'graphVersion', 'maxShardBytes', 'counts', 'shards']) || manifest.version !== 2 || manifest.format !== format || manifest.graphVersion !== 1 || !Number.isInteger(manifest.maxShardBytes) || manifest.maxShardBytes < 128 || manifest.maxShardBytes > deviceGraphShardBytes || !exactKeys(manifest.counts, deviceGraphSections) || !Array.isArray(manifest.shards)) throw new Error('Invalid version 2 device graph manifest');
  for (const count of Object.values(manifest.counts)) if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid device graph manifest counts');
}

/** Load every ordered shard and reconstruct the exact logical graph, including all map entries. */
export function assembleDeviceGraph(manifest, loadShard) {
  validateManifest(manifest);
  const entries = Object.fromEntries(deviceGraphSections.map(section => [section, []])), paths = new Set();
  const numbers = Object.fromEntries(deviceGraphSections.map(section => [section, 0]));
  let lastSection = -1;
  for (const shard of manifest.shards) {
    const sectionIndex = deviceGraphSections.indexOf(shard?.section);
    if (!exactKeys(shard, ['section', 'path', 'count', 'bytes']) || sectionIndex < lastSection || sectionIndex < 0 || !Number.isSafeInteger(shard.count) || shard.count < 1 || !Number.isSafeInteger(shard.bytes) || shard.bytes < 1 || shard.bytes > manifest.maxShardBytes) throw new Error('Invalid device graph shard descriptor');
    const expected = `graph/${shard.section}/${String(++numbers[shard.section]).padStart(4, '0')}.json`;
    if (shard.path !== expected || paths.has(shard.path)) throw new Error(`Invalid or duplicate device graph shard path: ${shard.path}`);
    paths.add(shard.path); lastSection = sectionIndex;
    const content = loadShard(shard.path);
    if (typeof content !== 'string' || byteLength(content) !== shard.bytes) throw new Error(`Missing or byte-mismatched device graph shard: ${shard.path}`);
    const value = JSON.parse(content);
    if (!exactKeys(value, ['version', 'section', 'items']) || value.version !== 1 || value.section !== shard.section || !Array.isArray(value.items) || value.items.length !== shard.count) throw new Error(`Invalid or count-mismatched device graph shard: ${shard.path}`);
    for (const item of value.items) {
      if (arraySections.has(shard.section) ? !object(item) : !Array.isArray(item) || item.length !== 2 || typeof item[0] !== 'string' || !item[0]) throw new Error(`Invalid graph entry in ${shard.path}`);
      entries[shard.section].push(item);
    }
  }
  const graph = { version: 1 };
  for (const section of deviceGraphSections) {
    if (entries[section].length !== manifest.counts[section]) throw new Error(`Incomplete device graph section: ${section}`);
    if (!arraySections.has(section) && new Set(entries[section].map(([key]) => key)).size !== entries[section].length) throw new Error(`Duplicate device graph map key: ${section}`);
    graph[section] = arraySections.has(section) ? entries[section] : Object.fromEntries(entries[section]);
  }
  const nodeIds = new Set();
  for (const node of graph.nodes) {
    if (typeof node.id !== 'string' || !node.id || nodeIds.has(node.id)) throw new Error(`Invalid or duplicate device graph node ${node.id}`);
    nodeIds.add(node.id);
  }
  for (const edge of graph.edges) if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to) || typeof edge.kind !== 'string' || !edge.kind) throw new Error('Device graph shard edge has an absent endpoint or kind');
  return graph;
}

/** A missing production manifest or shard is an error, never an empty optional graph. */
export function readStoredDeviceGraph(filename) {
  const directory = realpathSync(path.dirname(filename));
  const boundedRead = (target, maximum, expected) => {
    const info = lstatSync(target);
    if (!info.isFile() || info.isSymbolicLink() || info.size < 1 || info.size > maximum || (expected !== undefined && info.size !== expected)) throw new Error(`Device graph file must be regular and bounded before reading: ${target}`);
    if (!realpathSync(target).startsWith(`${directory}${path.sep}`)) throw new Error(`Device graph file escapes its manifest directory: ${target}`);
    return readFileSync(target, 'utf8');
  };
  const manifest = JSON.parse(boundedRead(filename, deviceGraphManifestBytes));
  validateManifest(manifest);
  const descriptors = new Map(manifest.shards.map(shard => [shard.path, shard]));
  return assembleDeviceGraph(manifest, relative => boundedRead(path.join(path.dirname(filename), relative), manifest.maxShardBytes, descriptors.get(relative).bytes));
}

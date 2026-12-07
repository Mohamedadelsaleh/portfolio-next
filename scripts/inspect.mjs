import { MongoClient } from 'mongodb';
import { readFileSync } from 'node:fs';
const env = Object.fromEntries(readFileSync('.env.local','utf8').split('\n').filter(Boolean).map(l=>{const i=l.indexOf('=');return [l.slice(0,i), l.slice(i+1)];}));
const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const admin = client.db().admin();
const { databases } = await admin.listDatabases();
console.log('databases:', databases.map(d=>`${d.name} (${(d.sizeOnDisk/1024).toFixed(0)} KB)`).join(', '));
const hasPortfolio = databases.some(d=>d.name==='portfolio');
if (!hasPortfolio) { console.log('portfolio: does not exist'); }
else {
  const db = client.db('portfolio');
  const cols = await db.listCollections().toArray();
  console.log('portfolio collections:', cols.length ? cols.map(c=>c.name).join(', ') : '(none)');
  for (const c of cols) console.log(`  ${c.name}: ${await db.collection(c.name).countDocuments()} docs`);
}
await client.close();

import { MongoClient } from 'mongodb';
import { readFileSync } from 'node:fs';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI is not set');
const dbName = process.env.MONGODB_DB ?? 'portfolio';
const work = JSON.parse(readFileSync(process.argv[2], 'utf8'));

const client = new MongoClient(uri);
await client.connect();
const db = client.db(dbName);
await db.collection('work').deleteMany({});
const res = await db.collection('work').insertMany(work.projects.map(({ slug, order, title, tag, url, img }) => ({ slug, order, title, tag, url, img })));
console.log(`seeded ${res.insertedCount} documents into ${dbName}.work`);
await client.close();

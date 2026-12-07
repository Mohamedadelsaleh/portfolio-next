import { MongoClient } from 'mongodb';
import { readFileSync } from 'node:fs';
const env = Object.fromEntries(readFileSync(new URL('../.env.local', import.meta.url),'utf8').split('\n').filter(Boolean).map(l=>{const i=l.indexOf('=');return [l.slice(0,i), l.slice(i+1)];}));
const c = new MongoClient(env.MONGODB_URI); await c.connect();
const db = c.db('portfolio');
await db.collection('work').updateOne({slug:'evently'}, {$set:{title: process.argv[2]}});
const d = await db.collection('work').findOne({slug:'evently'});
console.log('now in portfolio.work:', d.title);
await c.close();

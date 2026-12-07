import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI is not set');

let client: MongoClient | undefined;
let clientPromise: Promise<MongoClient> | undefined;

export function getClient(): Promise<MongoClient> {
  if (!clientPromise) {
    client = new MongoClient(uri as string);
    clientPromise = client.connect();
  }
  return clientPromise;
}

export async function getDb() {
  const c = await getClient();
  return c.db(process.env.MONGODB_DB ?? 'portfolio');
}

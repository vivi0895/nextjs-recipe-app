import { MongoClient } from "mongodb";

const uri = "mongodb+srv://vvlobo95_db_user:Test1234@test.zvz6m9t.mongodb.net/?appName=test";

let client: MongoClient;

export async function connectDB() {
  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }
  return client.db("myApp");
}
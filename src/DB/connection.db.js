import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.DB_URI);

let dbInstance;  

export const connectdb = async () => {
  try {
    await client.connect();
    console.log("DB Connected");

    dbInstance = client.db(process.env.DB_NAME || "assigment8");
    return dbInstance;
  } catch (error) {
    console.log(`DB Failed: ${error}`);
    throw error;
  }
};


export const getDb = () => {
  if (!dbInstance) throw new Error("Database not connected yet!");
  return dbInstance;
};

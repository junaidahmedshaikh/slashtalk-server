const { MongoClient } = require("mongodb");
require("dotenv").config();
let db;
const connectToDB = async () => {
  try {
    if (!process.env.CONNECTION_STRING) {
      throw new Error("CONNECTION_STRING environment variable is not set");
    }

    const client = new MongoClient(process.env.CONNECTION_STRING);
    await client.connect();
    db = client.db("junaiddb");
    console.log("Connected successfully to MongoDB server");
  } catch (error) {
    console.error("Database connection error:", error.message);
    throw error; // Re-throw the error so the server doesn't start
  }
};
const getDB = () => {
  if (!db) {
    throw new Error(
      "Database not connected. Please ensure the database connection is established."
    );
  }
  return db;
};
module.exports = { connectToDB, getDB };

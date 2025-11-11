import mongoose from "mongoose";

const { MongoClient } = require('mongodb');
const USER_NAME = "user_name";
const PASS = "password";
const URI = `mongodb+srv://${USER_NAME}:${PASS}@operationscluster.64btjvn.mongodb.net/operations?retryWrites=true&w=majority`;
    
export const client = new MongoClient(URI);

export async function connectToDB() {
    try {
      await mongoose.connect(URI, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log("Successfully connected to MongoDB with Mongoose");
    } catch (error) {
      console.error("Cannot connect to MongoDB: ", error);
      process.exit(1);
    }
  }

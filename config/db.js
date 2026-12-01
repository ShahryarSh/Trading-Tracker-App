//SOURCE GROUNDING: Derived from CRUD_Part-1.txt (config/db.js) and 
//"Mastering .gitignore in Node.js Projects" for dotenv credential protection

//Load environment variables from the root .env file into process.env
require('dotenv').config(); 

module.exports = {
  //Pull the MongoDB Atlas connection URI securely from environment variables
  //If process.env.MONGODB_URI is undefined, fall back to a local MongoDB URI
  URI: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tradingDB"
};
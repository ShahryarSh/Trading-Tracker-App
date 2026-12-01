//SOURCE GROUNDING: Derived from CRUD_Part-1.txt (models/book.js) and
//MongoDB.pptx / Class Lecture Transcripts (Mongoose Schema Architecture).

//Import the mongoose library to interact with NoSQL documents
const mongoose = require('mongoose');

//Define the Schema constructor for a Trading Log entry
const tradeSchema = new mongoose.Schema({
  //Calendar date of the log entry
  tradeDate: { 
    type: String, 
    required: true 
  },
  
  //Flag tracking execution discipline ("Yes" or "No")
  didTrade: { 
    type: String, 
    required: true, 
    enum: ['Yes', 'No'] //Restricts allowed values to this
  },
  
  //Ticker / Asset symbol traded (defaults to "N/A" if left blank)
  ticker: { 
    type: String, 
    default: 'N/A' 
  },
  
  //Instrument type executed
  tradeType: { 
    type: String, 
    default: 'None', 
    enum: ['Buy', 'Sell', 'Options', 'Crypto', 'None'] 
  },
  
  //Dollar profit or loss amount
  profitLoss: { 
    type: Number, 
    default: 0 
  },
  
  //Strategy execution notes, mindset logs, or trade setup details
  notes: { 
    type: String, 
    default: '' 
  }
}, {
  //Explicitly binds this Mongoose model to the "trades" collection in MongoDB
  collection: "trades"
});

//Compile the schema into a Mongoose Model named 'Trade' and export it 
//so route controllers can perform CRUD queries
module.exports = mongoose.model('Trade', tradeSchema);
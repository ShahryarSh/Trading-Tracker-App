#!/usr/bin/env node
//SOURCE: Derived from CRUD_Part-1 (server.js), 
//WebProject, MEAN Stack Development.pptx (Node HTTP Server),
//and Usage and example | Node.js v16.20.2 Documentation.

const app = require('./app');
const debug = require('debug')('trading-tracker:server');
const http = require('http');

//Set Port from environment or default to 3000
const port = process.env.PORT || '3000';
app.set('port', port);

//Create HTTP Server using the Express application object
const server = http.createServer(app);

//Start listening for incoming connections
server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
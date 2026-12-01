//SOURCE: Derived from CRUD_Part-1,
//WebProject, MEAN Stack Development.pptx (Express MVC & CommonJS),
//and Express.js Documentation.


const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');

//Database Configuration
const DB = require('./config/db');

//Connect to MongoDB Atlas
mongoose.connect(DB.URI);
const mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error:'));
mongoDB.once('open', () => {
  console.log('Successfully connected to MongoDB Cloud Atlas!');
});

//Import Route Handlers
const indexRouter = require('./routes/index');
const tradesRouter = require('./routes/trades');

const app = express();

//View Engine Setup (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

//Middleware Setup
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'node_modules')));

//Route Mounting
app.use('/', indexRouter);
app.use('/trades', tradesRouter);

//Catch 404 Error
app.use((req, res, next) => {
  next(createError(404));
});

//Global Error Handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

//Export the express app object
module.exports = app;
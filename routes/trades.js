//SOURCE: Derived from CRUD_Part-1,
//Class Lecture(Express Router & Mongoose Controller Methods).

//Connect the Express router with the Mongoose Trade Model
const express = require('express');
const router = express.Router();
const Trade = require('../models/trade');

/*1. READ: Display Trade Journal List */
router.get('/', async (req, res, next) => {
  try {
    const tradeList = await Trade.find().sort({ tradeDate: -1 });
    res.render('trades/list', {
      title: 'Trading Journal',
      TradeList: tradeList
    });
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Database Error' });
  }
});

/*2. CREATE: GET Display Add Form */
router.get('/add', (req, res, next) => {
  res.render('trades/add', { title: 'Add Trade Entry' });
});

/*3. CREATE: POST Process Add Form */
router.post('/add', async (req, res, next) => {
  try {
    const newTrade = new Trade({
      tradeDate: req.body.tradeDate,
      didTrade: req.body.didTrade,
      ticker: req.body.ticker || 'N/A',
      tradeType: req.body.tradeType || 'None',
      profitLoss: parseFloat(req.body.profitLoss) || 0,
      notes: req.body.notes
    });
    await Trade.create(newTrade);
    res.redirect('/trades');
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Error Creating Trade' });
  }
});

/*4. UPDATE: GET Display Edit Form */
router.get('/edit/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const tradeToEdit = await Trade.findById(id);
    res.render('trades/edit', {
      title: 'Edit Trade Entry',
      trade: tradeToEdit
    });
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Trade Not Found' });
  }
});

/*5. UPDATE: POST Process Edit Form */
router.post('/edit/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedTrade = {
      _id: id,
      tradeDate: req.body.tradeDate,
      didTrade: req.body.didTrade,
      ticker: req.body.ticker,
      tradeType: req.body.tradeType,
      profitLoss: parseFloat(req.body.profitLoss) || 0,
      notes: req.body.notes
    };
    await Trade.findByIdAndUpdate(id, updatedTrade);
    res.redirect('/trades');
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Error Updating Trade' });
  }
});

/*6. DELETE: GET Perform Delete Record */
router.get('/delete/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    await Trade.deleteOne({ _id: id });
    res.redirect('/trades');
  } catch (err) {
    console.error(err);
    res.render('error', { title: 'Error Deleting Trade' });
  }
});

module.exports = router;
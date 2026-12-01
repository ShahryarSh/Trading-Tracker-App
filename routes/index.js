//SOURCE: Derived from CRUD_Part-1,
//WebProject (routes/index.js), and Class Lecture

const express = require('express');
const router = express.Router();

/*GET Splash Home Page*/
router.get('/', (req, res, next) => {
  res.render('index', { title: 'Home' });
});

module.exports = router;
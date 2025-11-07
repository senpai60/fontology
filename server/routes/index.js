var express = require('express');
var router = express.Router();

const fontsRoute = require('./fonts')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


router.use('/fonts',fontsRoute)


module.exports = router;

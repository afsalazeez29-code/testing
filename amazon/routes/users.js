var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});//2
router.get('/india', function(req, res, next) {
  res.send('respond with a resource');
});//3
module.exports = router;

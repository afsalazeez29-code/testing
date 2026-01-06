var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('home-page');//1
});
router.get('/home', function(req, res, next) {
  res.render('home-page');
});


router.get('/login', function(req, res, next) {
  res.render('login-page');
});


router.get('/signup', function(req, res, next) {
  res.render('signup');
});

router.get('/name', function(req, res, next) {

  var  sample = [
       {'name': 'John', 'age': 25, 'city': 'New York'},
       {'name': 'Jane', 'age': 30, 'city': 'San Francisco'},
       {'name': 'Bob', 'age': 20, 'city': 'Chicago'}
   ]

  res.render('name',{array:sample});
  });



module.exports = router;
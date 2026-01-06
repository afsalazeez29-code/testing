var express = require('express');
var router = express.Router();

/* GET home page. */

    var places = 
    [
      {name : "New York" , country :"USA" , isPopular : true},
      {name : "Sreekaryam" , country :"India" , isPopular : false},
      {name : "Dubai" , country :"UAE" , isPopular : true},
    ];

    let message = "No2 Travel Website in Kerala"

router.get('/', function(req, res, next) {
  res.render('index', { places : places , message : message});
});

module.exports = router;

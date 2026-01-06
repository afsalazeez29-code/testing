var express = require('express');
var router = express.Router();

/* GET home page. */
var storeName = "My Book Store";
    var Books = 
    [
      {title : "Harry Potter" , Author :"JK Rowling"},
      {title : "Alchemist" , Author :"Paulo Coelho"},
      {title : "Kayar" , Author :"VM Basheer"}
    ];
router.get('/', function(req, res) {
    res.render("index", { title:storeName , list:Books });
  });

module.exports = router;

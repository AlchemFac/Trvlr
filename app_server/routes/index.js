var express = require('express');
var router = express.Router();
var ctrlTravlr = require('../controllers/travlrController');

/* GET home page. */
router.get('/', ctrlTravlr.homePage);

module.exports = router;
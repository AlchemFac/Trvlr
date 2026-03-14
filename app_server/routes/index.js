var express = require('express');
var router = express.Router();
var ctrlTravlr = require('../controllers/travlrController');

/* GET home page. */
router.get('/', ctrlTravlr.homePage);

/* GET travel page */
router.get('/travel', ctrlTravlr.travel);

module.exports = router;
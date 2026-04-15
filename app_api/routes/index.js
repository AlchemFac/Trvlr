const { expressjwt: jwt } = require('express-jwt');
const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');

const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  userProperty: 'payload'
});

router.route('/register')
  .post(ctrlAuth.register);

router.route('/login')
  .post(ctrlAuth.login);

router.route('/trips')
  .get(ctrlTrips.tripsList)
  .post(auth, ctrlTrips.tripsAddTrip);

router.route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindCode)
  .put(auth, ctrlTrips.tripsUpdateTrip)
  .delete(auth, ctrlTrips.tripsDeleteTrip);

module.exports = router;
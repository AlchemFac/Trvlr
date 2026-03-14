const fs = require('fs');

const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const homePage = (req, res) => {
    res.render('index', {
        title: 'Travlr Getaways'
    });
};

const travel = (req, res) => {
    res.render('travel', {
        title: 'Travel',
        trips
    });
};

module.exports = {
    homePage,
    travel
};
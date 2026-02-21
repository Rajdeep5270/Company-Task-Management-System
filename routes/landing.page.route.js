const express = require('express');
const { landingPage } = require('../controller/landing.page.controller');

const landingRoute = express.Router();

landingRoute.get('/', landingPage);

module.exports = landingRoute;
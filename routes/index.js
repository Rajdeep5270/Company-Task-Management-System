const express = require('express');

const route = express.Router();

route.use('/', require('./landing.page.route'));

// auth routes 
route.use('/auth', require('./auth.route'));

route.use('/employee', require('./employee.route'));;

module.exports = route;
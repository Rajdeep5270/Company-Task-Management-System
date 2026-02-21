const express = require('express');
const { loginPage, login } = require('../controller/auth.controller');

const authRoute = express.Router();

// login page rendering and login logic 
authRoute.get('/loginPage', loginPage);
authRoute.post('/login', login);

module.exports = authRoute;
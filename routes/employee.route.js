const express = require("express");
const { addEmployeePage, addEmployee, viewAllEmployeePage } = require("../controller/employee.controller");

const empRoute = express.Router();

// employee add form page rendering and add logic 
empRoute.get('/addEmployeePage', addEmployeePage);
empRoute.post('/addEmployee', addEmployee);

// view all employee page rendering 
empRoute.get('/viewAllEmployeePage', viewAllEmployeePage);

module.exports = empRoute;
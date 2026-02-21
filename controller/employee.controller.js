const Employee = require('../model/employee.model');

module.exports.addEmployeePage = (req, res) => {
    try {
        return res.render('employee/addemployeepage');
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
}

module.exports.addEmployee = async (req, res) => {
    try {
        const emp = await Employee.findOne({ email: req.body.email });

        if (emp) {
            console.log("Employee already exists");
            return res.redirect('/employee/addEmployeePage');
        }

        const newEmployee = await Employee.create(req.body);

        if (!newEmployee) {
            console.log("Employee insertion failed");
            return res.redirect('/employee/addEmployeePage');
        }

        console.log("Employee insertion successfully");
        return res.redirect('/employee/addEmployeePage');
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
};

module.exports.viewAllEmployeePage = async (req, res) => {
    try {
        const allEmp = await Employee.find();

        if (!allEmp) {
            console.log("Employee fetching failed");
            return;
        }

        return res.render('employee/viewallemployeepage', { allEmp });
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
}
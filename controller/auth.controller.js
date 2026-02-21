const Employee = require('../model/employee.model');

module.exports.loginPage = (req, res) => {
    try {
        return res.render('auth/login');
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
}

module.exports.login = async (req, res) => {
    try {
        const emp = await Employee.findOne({ email: req.body.email });

        if (!emp) {
            console.log("Email does not exist");
            return res.redirect('/auth/loginPage');
        }

        if (emp.password !== req.body.password) {
            console.log("Password does not match");
            return res.redirect('/auth/loginPage');
        }

        console.log("Login successfully");
        return res.render('dashboard');
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
}
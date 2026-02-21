module.exports.landingPage = (req, res) => {
    try {
        return res.render('landingPage');
    } catch (err) {
        console.log("Something went wrong");
        console.log("Error : ", err);
    }
}  
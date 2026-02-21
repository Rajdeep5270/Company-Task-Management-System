require('dotenv').config();
const express = require('express');
require('./config/db.config');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// on / index js route 
app.use('/', require('./routes/index'));

app.listen(process.env.PORT, err => {
    if (err) {
        console.log("Server is not started...", err);
        return;
    }

    console.log("Server is started...");
}) 
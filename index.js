

const express = require('express');
const path = require('path');
const session = require('express-session');
const fileUpload = require('express-fileupload');
require("dotenv").config();

var userRoute = require("./routes/user");
var adminRoute = require("./routes/admin");

const app = express();

app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));


app.use("/", userRoute);
app.use("/admin", adminRoute);


const PORT = process.env.PORT || 1000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
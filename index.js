

// const express = require('express');
// const path = require('path');
// const session = require('express-session');
// const fileUpload = require('express-fileupload');
// require("dotenv").config();

// var userRoute = require("./routes/user");
// var adminRoute = require("./routes/admin");

// const app = express();

// app.use(session({
//     secret: 'mysecretkey',
//     resave: false,
//     saveUninitialized: false
// }));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(fileUpload());

// app.set('view engine', 'ejs');
// app.set('views', path.join(__dirname, 'views'));

// app.use(express.static(path.join(__dirname, 'public')));


// app.use("/", userRoute);
// app.use("/admin", adminRoute);


// const PORT = process.env.PORT || 1000;

// app.listen(PORT, () => {
//     console.log("Server running on port " + PORT);
// });



const express = require('express');
const path = require('path');
const session = require('express-session');
const fileUpload = require('express-fileupload');
require("dotenv").config();

// Import Routes
const userRoute = require("./routes/user");
const adminRoute = require("./routes/admin");

const app = express();

// Session Configuration
app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static Files Setup
app.use(express.static(path.join(__dirname, 'public')));

// Basic Test Route (To check if server is alive)
app.get('/health', (req, res) => {
    res.send("Server is healthy and running!");
});

// Use Routes
app.use("/", userRoute);
app.use("/admin", adminRoute);

// Global Error Handler (To catch and display errors)
app.use((err, req, res, next) => {
    console.error("Detailed Error:", err.stack);
    res.status(500).send("Something went wrong! Error: " + err.message);
});

// Use Render's Dynamic Port or fallback to 10000
const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
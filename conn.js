

var mysql = require("mysql2");
var util = require("util");

var conn = mysql.createConnection({
    host: "b5y9on4sb3kkjb3whcbh-mysql.services.clever-cloud.com",
    user: "uvtdhiqhdp1kmayj",
    password: "nRVnKtUx8zH0OWMnyKA4",   
    database: "b5y9on4sb3kkjb3whcbh",
   
});


var exe = util.promisify(conn.query).bind(conn);

module.exports = exe;


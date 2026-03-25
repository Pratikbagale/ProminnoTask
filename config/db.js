
const mysql = require("mysql2");

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'mwQg67XN',
    database:'prominno'
});

db.connect((err) => {
    if(err){
        console.error("Database Connection failed:",err);
    } else{
        console.log('Database Connected Successfully ');
    }
})

module.exports = db;
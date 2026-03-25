
const db = require("../config/db");

exports.createUser = (data, callback) => {
    const sql = "INSERT INTO users SET ?";
    db.query(sql,data,callback);
};

exports.findByEmail = (email, callback) => {
    db.query("SELECT * FROM users WHERE email = ?",[email],callback);
};

exports.getAllSellers = (callback) =>{
    db.query("SELECT id,name,email FROM users WHERE role='seller'", callback);
};
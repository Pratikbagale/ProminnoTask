
const db = require("../config/db");

exports.addProduct = (data,cb) => {
    db.query("INSERT INTO products SET ?", data,cb);
};

exports.getProductsBySeller = (sellerId, limit, offset, cb) => {
    db.query(
        "SELECT * FROM products WHERE seller_id=? LIMIT ? OFFSET ?",
        [sellerId, limit, offset],
        cb
    );
};

exports.getProductById = (productId, sellerId, cb) => {
    db.query(
        "SELECT * FROM products WHERE id = ? AND seller_id = ?",
        [productId, sellerId],
        cb
    );
};

exports.deleteProduct = (id, sellerId, cb) => {
    db.query(
        "DELETE FROM products WHERE id=? AND seller_id=?",
        [id, sellerId],
        cb
    );
};

const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");

exports.createSeller = async (req, res) => {
    const {name, email, password} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = {
        name,
        email,
        password: hashedPassword,
        role: 'seller'
    };

    userModel.createUser(data, (err) => {
        if(err) return res.status(500).json(err);
        res.status(201).json({message:'Seller created'});
    });
};

exports.getSellers = (req,res) => {
    userModel.getAllSellers((err,result) => {
        if(err) return res.status(500).json(err);
        res.json(result);
    });
};
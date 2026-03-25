
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

exports.login = (req,res) => {
    const {email, password} = req.body;

    console.log("Request Body:",req.body);
    

    userModel.findByEmail(email,async (err,result) =>{
        if(err) return res.status(500).json(err);

        console.log("DB Result:", result);
        

        if(result.length === 0)
            return res.status(404).json({message:'User not found'});

        const user = result[0];

        console.log("Entered Password:", password);
        console.log("Stored Hash:", user.password);
        
        const isMatch = await bcrypt.compare(password, user.password);

         console.log("Password Match:", isMatch);
        if (!isMatch)
            return res.status(401).json({message:'Invalid credentials'});

        const token = jwt.sign(
            {id: user.id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        );

        res.json({token, role:user.role});
    })
}
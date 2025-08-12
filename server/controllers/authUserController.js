const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/users');

//registering user
const registerUser = async (req, res)=>{
    try {
        const { userName, email, password } = req.body;
        const existingUser = await User.findOne({$or: [{ email}, {userName}]});
        if(existingUser) return res.status(400).json({message: 'User already exists'});
        
        const hashedPassword = await bcrypt.hash (password, 8);
        const user = await User.create({userName, email, password: hashedPassword})
        res.status(201).json({message: "user registered sucessfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "unable to register"});
    }
};
//log in user
const loginUser = async (req, res)=> {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({ $or: [{email: email}]});
        if (!user) return res.status(400).json({message: 'User not found'});
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
        const token = jwt.sign({id: user._id }, process.env.JWT_SECRET,{ expiresIn: 'id'});
        res.json({
            token,
            user:{
                id: user._id,
                userName: user.userName,
                email:user.email
            },
        });

    } catch (error) {
        res.status(500).json({ message: "unable to log in"});   
    }
};
module.exports = {registerUser, loginUser};
const express=require('express');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const User=require('../models/User');
const {protect}=require('../middleware/authMiddleware');

const router =express.Router();

const generateToken=(user)=>{
    return jwt.sign(
        {id:user._id, username:user.username},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    );
};

//post/ api/auth/regiser

router.post('/register',async(req,res)=>{
    try{
        const{ username, email,password}=req.body;
        if(!username || !email || !password){
            return res.status(400).json({message:'All fields are required'});
        }
        const existingUser=await User.findOne({ $or:[{email},{username }]});
        if(existingUser){
            return res.status(400).json({ message:'Username or email already in use'});
        }
        const salt =await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password,salt);
        const user =await User.create({
            username,
            email,
            password:hashedPassword,
                });
                res.status(201).json({
                    token:generateToken(user),
                    user:{
                        id:user._id, username:user.username, email:user.email},
                });
            } catch(err){
                res.status(500).json({message:'Server error', error:err.message});
            }
});

//POST/ api/ auth/login

router.post('/login', async (req,res)=>{
    try{
        const{email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message: 'Email and password are required'});
        }
        //// Explicitly include password since User schema has select: false
        const user=await User.findOne({
            email}).select('+password');
            if(!user){
                return res.status(401).json({message: 'Invalid credentials'});
            }
            const iMatch=await bcrypt.compare(password, user.password);
            if(!isMatch){
                return res.status(401).json({ message: 'Invalid credentials'});
            }
            res.json({token: generateToken(user), user:{id:user._id, username: 'Server error', error: err.message}
        });
    } catch (err){
        res.status(500).json({ message: 'Server error', error:err.message});
    }
});
// GET /api/auth/me (verify active session on page refresh)
router.get('/me', protect,(req,res)=>{
    res.json({ user:req.user });
});
module.exports=router;

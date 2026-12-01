const express=require('express');
const Room=require('../models/Room');
const {protect}=require('../middleware/authMiddleware');
const router=express.Router();

//GET / api/rooms - fetch all chat rooms

router.get('/', protect, async(req,res)=>{
    try{
        const rooms= await Room.find()
        .populate('createdBy', 'username')
        .sort({createdAt:-1});
        res.json(rooms);
    }
    catch(err){
        res.status(500).json({message: 'Failed to fetch rooms', error: err.message});
    }
});
module.exports=router;
const express=require("express");
const router=express.Router();

const Order=require("../models/Order");
const auth=require("../middleware/authMiddleware");

router.post("/",auth,async(req,res)=>{

const order=new Order({
userId:req.user.id,
products:req.body.products,
total:req.body.total
});

await order.save();

res.json(order);

});

module.exports=router;
const express=require("express");
const router=express.Router();

const Cart=require("../models/Cart");
const auth=require("../middleware/authMiddleware");

router.get("/",auth,async(req,res)=>{

const items=await Cart.find({userId:req.user.id});

res.json(items);

});

router.post("/",auth,async(req,res)=>{

const item=new Cart({
userId:req.user.id,
productId:req.body.productId,
quantity:1
});

await item.save();

res.json(item);

});

module.exports=router;
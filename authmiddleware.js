const jwt=require("jsonwebtoken");

const SECRET="ecommerceSecret";

function auth(req,res,next){

const header=req.headers.authorization;

if(!header){
return res.status(401).json({message:"Access Denied"});
}

const token=header.split(" ")[1];

try{

const verified=jwt.verify(token,SECRET);

req.user=verified;

next();

}catch(err){

res.status(400).json({message:"Invalid Token"});
}

}

module.exports=auth;
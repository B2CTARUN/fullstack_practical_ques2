const express=require('express');
const app=express();
const authMiddleware=(req,res,next)=>{
    const auth=req.headers.authorization;
    if(auth=='admin123'){
next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};
app.get('/public',(req,res)=>{
    res.send("This is public route");
});
app.get('/private',authMiddleware,(req,res)=>{
    res.send("Welcome to private route");
});
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
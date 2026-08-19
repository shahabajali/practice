import express from'express'
import bcrypt from'bcrypt'
import jwt from'jsonwebtoken'

import cookieParser from 'cookie-parser';
const app  = express();
app.use( cookieParser())
app.get("/",(req,res)=>{
    // res.cookie("name","shahabaj");
    // res.send("done")
    /////////////////////////////////////////
//     bcrypt.genSalt(10, function(err, salt) {
//     bcrypt.hash("polololo", salt, function(err, hash) {
//         console.log(hash);
//     });
// });
//////////////////////////////////////////////
// bcrypt.compare("polololo","$2b$10$75oBhe/6ixwNZIoliR6l.F.wu5Zyu9oTqKuTqWk2kLqXRB5j/utq",(err,result)=>{
//     console.log(result);
// })
////////////////////////////////////////////////////////
// token
let token =  jwt.sign({email:"shahabajali2003@gmail.com"},"secret");
// token pas to browser help of cookies
res.cookie("token",token);
res.send("done");
})
// app.get("/read",(req,res)=>{
//     console.log(req.cookies)
//     res.send("read");
// })
// read
app.get("/read",(req,res)=>{
    console.log(req.cookies.token);
    res.send("read");
})
// verify
app.get("/verify",(req,res)=>{
    let  data = jwt.verify(req.cookies.token,"secret");
    console.log(data);
    res.send("verify");
})
app.listen(5000,()=>{
    console.log('server run on = ',5000)
})
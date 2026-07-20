const mongoose=require('mongoose');

const loginschema=new mongoose.Schema({
    username:String,
    role:String,
    logintime:String
})

module.exports=mongoose.model("Login",loginschema);


//collection name : Login


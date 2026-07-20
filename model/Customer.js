const mongoose=require('mongoose');

const customerschema=new mongoose.Schema({
    firstname:{
        type:String,
        required:true,
    },
    lastname:{
        type:String,
        required:true,
    },
    location:{
        type:String,
    },
    emailid:{
        type: String,        
    },
    phonenum:{
        type:String,
    },
    membtype:{
        type:String,
        enum:["3months","1year","lifetime"],
        default:"3months",
    }
});

module.exports=mongoose.model("Customer",customerschema);


//collection name : user


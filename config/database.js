const mongoose=require("mongoose");
require("dotenv").config();

const dbconnect=()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true,
    })
    .then(()=>{
        console.log("Db ka connection is succesfull");
    })

    .catch((error)=>{
        console.log("Error in db ka connection:");
        console.log(error);
        console.error();
        process.exit(1);
    })
    
}


module.exports=dbconnect;
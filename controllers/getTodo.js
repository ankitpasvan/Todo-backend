
const Todo=require("../models/Todo");

// define route handler

const getTodo=async(req,res)=>{

    try{
        // featch all item from todo database
        const todos = await Todo.find({});

        // response
        res.status(200)
        .json({
            success:true,
            data:todos,
            message:"entire todo data is featched",
        })

    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
         success:false,
         data:"internal server error",
         message:err.message,
         
        })
    }

}

module.exports={getTodo};
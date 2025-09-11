
const Todo=require("../models/Todo");

//  define route handler

const deleteTodo=async(req,res)=>{
    try{
        const {id} =req.params;

        await Todo.findByIdAndDelete(id);
        res.json({
            success:true,
            message:"Todo delete succesfully",
        })

    }
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:`server error:`
        })

    }
}


module.exports={deleteTodo};
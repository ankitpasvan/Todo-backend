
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

const getTodoById=async(req,res)=>{
    try{
        // extract todo item basis on id
        const id=req.params.id;
        const todo=await Todo.findById({_id:id})

        // data for given id not found
        if(!todo){
            return res.status(404).json({
                sucess:false,
                message:"no data found with given id"
            })
        }
        // data for given id found 
        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data successfully featched`,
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

module.exports={getTodo,getTodoById};
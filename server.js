
const express=require("express");
const app=express();

// load config from env file
require("dotenv").config();
const PORT=process.env.PORT || 4000;

//  middle ware to parse json request body

app.use(express.json());

// import routes for todo api

const todoRoutes=require("./routes/todos");
// mount the todo aspi routes

app.use('/api/v1',todoRoutes);

// start server

app.listen(PORT, () => {
  console.log(`Server started successfully at ${PORT}`);
});



// db connection
const dbconnect=require("./config/database");
dbconnect();
// default routes

app.get('/',(req,res)=>{
    res.send(`<h2> khush toh bahot hoge<h2>`);
})

const express = require("express");
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Task = require('./Models/Task');

dotenv.config();

const app = express();


// middleware
app.use(cors());
app.use(express.json());

//connect to mongodb

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connect To Mongodb");
    app.listen(process.env.Port || 5000, ()=> 
        console.log( `Server is running on port  ${process.env.Port || 5000}`)
    );
}).catch((err)=>{
    console.log(err)
});


// roouts

// get
app.get("/tasks", async (req , res)=> {
    try{
        const tasks = await Task.find().sort({createdAt: -1});
        res.json(tasks);
    }catch(err){
        res.status(500).json({Message: "failed to fetch tasks"})
    }
});

//post

app.post("/tasks", async (req ,res)=>{
    try {

        const {title} = req.body;

        if (!title || !title.trim()){
            return res.status(400).json({message: "Title is required"})
        }

        const task = await Task.create({title : title.trim()});
        res.status(201).json(task);
        
    } catch (error) {
        res.status(400).json({message: "Failed to create"})
    }
});

//update 

app.patch('/tasks/:id' , async (req , res)=>{
    const { id }= req.params;
    const updates = req.body;


    try {
        const task = await Task.findByIdAndUpdate(id , updates, {
            new:true,
        });

        if (!task){
            return res.status(404).json({message: "Task not found"})

        }
        res.json(task);
    } catch (error) {
        res.status(500).json({message: 'failed to updates'})
        
    }
});

//delete 

app.delete('/tasks/:id', async (req ,res)=>{

    const{id} = req.params;
    
    try {
        const task = await Task.findByIdAndDelete(id);
        if (!task){
            return res.status(404).json({message: "task not found"})
        }

        res.json({message : "Task Deleted"})
    } catch (error) {
        res.status(500).json({message:"failed to deleted"})
    }

});



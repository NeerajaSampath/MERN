const { default: mongoose } = require("mongoose");
const taskModel = require("../Models/taskModel.js");

// craete task post
const createTask = async (req, res)=>{
    // const { title='', description='' } = req?.body;
    console.log("req?.body", req?.body)
    try {
        const response = await taskModel.create(req?.body);
        res.status(200).json(response);
    } catch (error) {
        console.log("error", error);
        
        res.status(400).json({message: error.message})
    }
}
// get all task GET
const getTask = async (req, res)=>{
    try {
        const response = await taskModel.find();
        const data = response.map((item)=>{
            return {
                id: item?._id,
                title: item?.title,
                description: item?.description
            }
        })
        res.status(200).json(data);
    } catch (error) {
        console.log("error", error);
        res.status(400).json({message: error.message})
    }
}

// get task by ID GET
const getTaskById = async (req, res)=>{
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).send({message: "no task found"})
    }
    try {
        const response = await taskModel.findById(id);
        res.status(200).json(response);
    } catch (error) {
        console.log("error", error);
        res.status(400).json({message: error.message})
    }
}

module.exports = {createTask, getTask, getTaskById}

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

module.exports = {createTask}

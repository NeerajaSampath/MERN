const express = require('express');
const mongoose = require('mongoose');
require("dotenv").config();
const app = express();

const taskRoutes = require("./route/taskRoute");

//MIDDLEWARE .use() adn next () => once middleware run app will execute to another function otherwise it wont.
app.use((req, res, next)=>{
    console.log(`path ${req.path} & method ${req.method}`);
    next(); // app will run next functions or method
})

app.use(express.json())

mongoose.connect(process.env.MONGODB_URL).then(()=>{
    app.listen(process.env.PORT, ()=>{
        console.log(" mongodb successfully, app listening to " + process.env.PORT);
    })
}).catch((err)=>{
    console.log("errr", err)
})

app.use("/api/tasks", taskRoutes)

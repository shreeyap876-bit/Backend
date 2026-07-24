const express = require('express');
const connectDB = require('./src/config/db');
connectDB();
const app = express();
const TaskRoutes = require('./src/routes/TaskRouts');
app.use(express.json());

app.use('/task', TaskRoutes);


app.listen(5000, ()=>{
     console.log("Server is running on http://localhost:5000");
})
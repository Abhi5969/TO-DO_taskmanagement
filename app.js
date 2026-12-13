const express=require('express');
const PORT= 2200;
const path= require('path');
const homeRouter = require('./router/homeRouter');
const taskRouter = require('./router/taskRouter');

const app=express();

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', 'view');
app.use(express.static(path.join(__dirname,'public')))


app.use(homeRouter);
app.use(taskRouter)
app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
})

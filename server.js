const express=require('express');

const app=express();

app.use(express.static("public"));

app.set("view engine","ejs");

app.get('/',(req,res)=>{
    res.render('Home');
})
app.get('/courses',(req,res)=>{
    res.render('Courses');
})
app.get('/projects',(req,res)=>{
    res.render('Projects');
})
app.get('/view',(req,res)=>{
    res.render('View');
})
app.get('/viewform',(req,res)=>{
    res.render('Viewform');
})
app.get('/viewqr',(req,res)=>{
    res.render('Viewqr');
})
app.get('/viewguess',(req,res)=>{
    res.render('Viewguess');
})
app.get('/viewrand',(req,res)=>{
    res.render('Viewrand');
})
app.get('/viewcount',(req,res)=>{
    res.render('Viewcount');
})
app.get('/viewapi',(req,res)=>{
    res.render('Viewapi');
})
app.get('/websites',(req,res)=>{
    res.render('Websites');
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`server running on port ${PORT}`);
});
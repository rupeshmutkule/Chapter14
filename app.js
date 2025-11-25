
const express=require('express');
const storeRouter=require('./routes/storeRouter');
const hostRouter = require('./routes/hostRouter');
const rootdir= require('./utils/pathUtil');

const path= require('path');

const errorController =require('./controllers/error')

const app =express();
app.set('view engine','ejs');
app.set('views','views')

app.use((req,res,next)=>{
   console.log(req.url,req.method);
   next();
})

app.use(express.urlencoded());

app.use(storeRouter)
app.use("/host",hostRouter)

app.use(express.static(path.join(rootdir,'public')));

app.use(errorController.pageNotFound)
const PORT=3000;


app.listen(PORT,()=>{
   console.log(`server running on http://localhost:${PORT}`);
})
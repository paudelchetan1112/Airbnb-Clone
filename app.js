//core module
 const path=require('path')
//External module
const express=require('express');



//local module
const rootDir=require("./utils/pathUtil")
const storeRouter=require('./routes/storeRouter');
const hostRouter = require('./routes/hostRouter');
const errorController=require('./controllers/error')
const app=express();
app.set('view engine','ejs');
app.set('views', path.join(rootDir, 'views'));
app.use(express.static(path.join(rootDir, 'public')));
app.use(express.urlencoded())
app.use(storeRouter);
app.use("/host",hostRouter);
app.use(errorController.pageNotFound);
const PORT=3000;
app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`)

})
const express = require("express")
const app = express()
const port = 3000

//loading the middleware into the app
//inbuilt middleware
app.use(express.json());

// middleware - login, authentication , validation


// cretaion of middleware
// const loggingMiddleware = function(req,res, next){
//     console.log("logging kar ra hu");
//     next();
// }
//loading middleware into application
//app.use(loggingMiddleware);

// const authMiddleware = function(req,res,next){
//     console.log("auth kar ra hu");
//    // res.send("chlo sidha ghar");
//     next();
// }

// app.use(authMiddleware);

// const validationMiddleware = function(req, res, next){
//     console.log("validation kar ra hu");
//     next();
// }

// app.use(validationMiddleware);\

const route = require("./routes/routes");

// mountin the routes

app.use("/api",route);


app.get('/', (req, res) =>{
    console.log("mai route handler hu");
    console.log(req.body);
    res.send("Hello juhi");
})

app.listen(port, () => {
    console.log(`app listening on port ${port}`)
})
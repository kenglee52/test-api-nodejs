const express = require("express");
const cors = require("cors");

const bodyParser=require("body-parser");
const port=process.env.PORT||3000
const app=express();
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(cors());

app.get("/test",(req,res) => {
         res.status(200).json({
                  message: "Deploy successfully"
         })
});

app.listen(port,() => {
         console.log(`Server is running on port ${port}`)
})
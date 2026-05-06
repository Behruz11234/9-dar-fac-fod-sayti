const express = require('express');
const cors = require("cors")
require("dotenv").config()
const bodyParser = require("body-parser")
const productRoutes = require('./router/product.routes')
const router = require('./router/product.routes')


const app = express()
const PORT = process.env.PORT || 3000
app.use(cors({origin: "*"}))
app.use(bodyParser.urlencoded({extended: true}))
app.set("view engine", "ejs")
app.use(express.static("public"))

////////////////// router///////////////
app.use(productRoutes)
app.listen(PORT, () => {
  console.log("Server ishladi");
});
  



const express = require("express")
require('dotenv').config()
const oktaService = require('./services/oktaService.js');
const app = express()
const port = process.env.PORT

app.get('/users', oktaService.getUsers)
app.get("/devices", oktaService.getDevices)
app.get("/device/:id", oktaService.getDeviceById)

app.listen(port, () => {
    console.log(`Backend is running on Port 🚀: ${port}`)
})
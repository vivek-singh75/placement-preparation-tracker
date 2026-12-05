const express = require("express");

const dataScienceRouter = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const dataScienceLearningControllers = require("../Controllers/dataScience.controller");



dataScienceRouter.get("/topics" ,authMiddleware.authMiddleware,  dataScienceLearningControllers.dataScienceLearning)



module.exports = dataScienceRouter
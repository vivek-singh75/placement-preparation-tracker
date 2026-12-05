const dataScienceLearningModel = require("../models/dataScienceModel")


async function dataScienceLearning(req , res) {
    try {
        const dataScienceTopics = await dataScienceLearningModel.find()

        if(!dataScienceTopics){
            return res.status(400).json({
                success : false ,
                message : "failed to fetch"
            })
        }


        res.status(200).json({
            success : true,
            dataScienceTopics
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success : false ,
            message : error.message
        })
    }
}



module.exports = {
    dataScienceLearning
}
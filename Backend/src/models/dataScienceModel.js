const mongoose = require('mongoose');

const subTopicSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
    }
});

//for data science topics
const dataScienceLearningSchema = new mongoose.Schema({
    technology: {
        type:String,
        required : true
    },
    Topics: {
        type: [subTopicSchema],
        default : []

    }

},{
    timestamps: false
})



const dataScienceLearningModel = mongoose.model
("dataScienceLearningContents" , dataScienceLearningSchema , "dataScienceLearningContents")


module.exports = dataScienceLearningModel
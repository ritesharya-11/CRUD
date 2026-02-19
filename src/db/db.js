const mongoose = require("mongoose")

function connectToDB(){
    mongoose.connect("mongodb+srv://ritesharya9955_db_user:XP7FcnlvddlEDoEW@cluster0.bwmy4kk.mongodb.net/cohort")
    .then(()=>{
        console.log("connectToDB");
        
    })
}

module.exports = connectToDB
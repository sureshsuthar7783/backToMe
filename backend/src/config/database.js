


// the purpose of this file ===>>>  database.js is usually created to CONNECT your application with the database.



const mongoose = require("mongoose")   // :👉 “Bring the Mongoose library into this file so we can work with MongoDB.”





// =====>>>>>> This function is used to CONNECT your backend application to MongoDB database.
 
function connectDB(){
    mongoose.connect("mongodb+srv://yashsuthar:ieMBTf9BSBFdEl0i@cluster0.7imnn4g.mongodb.net/day-13")   ///👉 “Connect Node.js application to the MongoDB database.”
    .then(()=>{
        console.log(" the server is connected to the DB")
    })
 }

 module.exports = connectDB   //  here we exporting the connectDB() so we can use use it into app.js fie and call this function there to connect with mongoDB

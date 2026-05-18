
// the purpose of this file ===>>>>  app.js usually use for creating the server 



const express   = require("express")  //   ===== >>>>>>>  so here we are ijmporting the express library and storing into the express



const mongoose = require("mongoose");  // :  ===== >>>>>>> 👉 “Bring the Mongoose library into this file so we can work with MongoDB.”



const connectDB = require("./config/database");   //   ===== >>>>>>>   👉 here we are impoting the function from database.js
connectDB()  // here we are running the function so the server can connect with database



const app = express()  //   ===== >>>>>>>  so here we have created the server and storing it into the app variable

const userModel = require("./models/note.model")  //   ===== >>>>>>> we are importing the usermodel from the notes.model.js so that we can perform the some operation like post ,get ,delete , patch 


  

app.use(express.json())     // it is the middleware,,,,,, useful for converting the json data  into javascript object /////====>> if you are not using this , then you will be getting the error like data is undefined of (( request.body ))

app.post("/notice", async (req, res) => {      /// here were are creating the post api for the save te data in the database

  try {

    const { name, role , password} = req.body;      //// here we getting data from the (( req.body )) and destrucing it and storing  it in the respective separate variables
   

   



          
//  userModel is the MODEL object that talks to the users collection in MongoDB.

//userModel = Database manager for users :
//It is responsible for:
// ✅ Saving users
// ✅ Reading users
// ✅ Updating users
// ✅ Deleting users  


  const user = await userModel.create({ name, role, password});   ///👉 userModel.create() is a Mongoose method that creates a new document and saves it into the MongoDB collection. //
                                                                    ///Creates MongoDB Document
                                                                    //  {
                                                                    //  name: "Abhi",
                                                                    //  role: "admin",
                                                                    //  password: "123"
         
         
         
         
         
         
         
         
         
         
      
    res.status(201).json({
      message: "Note created successfully",
      user
    });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});


















app.get("/notice", async (req, res) => {

  try {

    const user = await userModel.find();

    res.status(200).json({
      message: "Notes fetched successfully",
      user
    });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});


module.exports = app;   //   ===== >>>>>>> so now we are exporting the app  variable which hold the created server
                         //   ===== >>>>>>>  and import into server.js and start the server 

















                         ///Backend = Restaurant kitchen 👨‍🍳
// Frontend = Customer 🍽️
// // JSON = Food plate format 🍱  
// 
// Why JSON is Important in Full-Stack

// Because JSON is:

// ✔ Lightweight
// ✔ Easy to read
// ✔ Works in all languages
// ✔ Standard for APIs
//  }
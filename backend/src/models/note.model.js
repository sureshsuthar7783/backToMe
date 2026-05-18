
const mongoose = require("mongoose")    //    ===== >>>>>>>    here we are requiring the mongoose library function and it for creating the schemas and model 

  const userSchema = new mongoose.Schema({    //    ===== >>>>>>>  here we are accesing the schema class ,from the mongoose library
    name:String,    
    role:String,
    password:String
})



 const userModel = mongoose.model("user",userSchema);   //  ===== >>>>>>>  basically we are creating the model to perfrom the operation like save data ,delete data ,upadate data ,access data  

 module.exports = userModel  //  ===== >>>>>>>  so here we are export so that we can import into app.js ans use it or perform the operation like post , get , patch , delete 
 




//   const mongoose = require("mongoose")

// const userSchema =  new mongoose.Schema({}) 



// const usermodel  = mongoose.model("user",userModel)
  
// module.exports = userModel



//   const mongoose = require('mongoose')


// const userSchema =  new mongoose.Schema({})

// const userModel = mongoose.model("user",userSchema)

// module.exports = userModel





//   const mongoose = require("mongoose")

//   const userSchema = new mongoose.Schema({})

//   const userModel = mongoose.model("user",userSchema)

//   module.exports = userModel

   



// const mongoose = require("mongoose")

// const userSchema = new mongoose.Schema({})

// const userModel = mongoose.model("user",userModel)

// module.exports = userModel 



//    const mongoose = require("mongoose")        ===== >>>>>>> // here we are using the mongoose for creating the schema and models 


//    const userSchema = new mongoose.Schema({})       ===== >>>>>>>// here we  are creating the schema and assign the attribute into it 

//    const userModel  = mongoose.model("user", userSchema)      ===== >>>>>>>// so here we are creating the model and passing the collection name called user and schema into it  


//    module.exports = userModel      ===== >>>>>>>// here we are exporting the usermodel to perform the operation like post , get , update ,delete 




//  const mongoose = require("express")

//  const userSchema = new mongoose.Schema({})

//  const userModel = mongoose.model("user",userSchema)

//  module.exports = userModel 





//   const mongoose = require("mongoose")

//   const userSchema = new mongoose.Schema({})

//   const userModel = mongoose.model("user",userSchema)

//   module.exports = userModel


//   const mongoose = require("express")

//   const userSchema = new mongoose.Schema({})

//   const userModel = mongoose.model("user",userSchema)

//   module.exports = userModel
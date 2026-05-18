
// the purpose of this file ===>>>>  server.js usually use for start the server 




  const app = require('./src/app')  // here we are importing the app.js code into server.js for starting the server here


  app.listen(3000,()=>{
    console.log("the server is running on the port 30000")  // here we are starting the server and waiting for the request 
    
  })                   // analogy like : open the restaurant and wait for the customers so the port number  3000 you can assume like door no 3000 of hotel
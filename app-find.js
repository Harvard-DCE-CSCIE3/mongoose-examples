//app-find.js
// example of querying the database with Mongoose.  
// This file assumes that you have already run app-setup.js to populate the 
// database with some sample data.  
// See the lecture video for more information on this example.
const mongoose = require("mongoose");

mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PWD}@cluster0.njksd.mongodb.net/cscie31?appName=Cluster0`)
  .then(async ()=>{
    console.log("connected!");

    var characterSchema = mongoose.Schema({
      name: {type: String, required:true},
      role: {type: String, required:false},
      story: {type: String, required:false}
    });
    var Character = mongoose.model('Character', characterSchema);
    
    // here will will query for characters in the story "The Ghastly Ordeal of Timothy Cavendish".  
    // We can use a regular expression to do a case-insensitive search for the word "Ghastly" in 
    // the story field.  We can also specify that we only want the name and role fields 
    // returned, and we can sort the results by name in descending order.  
    // Finally, we call exec() to execute the query and return a Promise, which we 
    // await to get the results.
    let characters = await Character.find({story: /ghastly/i}, "name role")
      .sort("-name")
      .exec();
      console.log(`found characters!`, characters);
      
}).catch((err)=>{console.error(err+ "errored out!")});

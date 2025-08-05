const mongoose = require("mongoose");

const conn = async () => {
   try {
     await mongoose.connect("mongodb+srv://User:User123@cluster0.xc6lkpm.mongodb.net/")
        console.log("Connect");
   } catch (error) {
        console.error("MongoDB connection failed:", error.message);
   }
}
conn();


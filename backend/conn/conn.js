const mongoose = require("mongoose");

const conn = async (req, res) => {
   try {
     await mongoose.connect("mongodb+srv://User:User123@cluster0.xc6lkpm.mongodb.net/").then(() => {
        console.log("Connect");
    })
   } catch (error) {
        res.status(400).json({
            message: "Not COnnected",
        });
   }
}
conn();

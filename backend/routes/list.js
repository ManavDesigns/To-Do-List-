const router = require("express").Router();
const user = require("../models/user");
const list = require("../models/list");

// Create
router.post("/addtask", async (req, res) => {
try {
     const { title, body, email } = req.body;
    const existingUser = await User.findone({email});
    if(existingUser){
        const List = new List({title,body,user: existingUser});
        await List.save().then(()=>res.status(200).json);
        existingUser.List.push(List);
        existingUser.save();
    }
    
} catch (error) {
    console.log("Error");
}
});


// Update
router.put("/updatetask/:id", async (req, res) => {
try {
     const { title, body, email } = req.body;
    const existingUser = await User.finedone({email});
    if(existingUser){
       const li = await list.findByIdAndUpdate(req.params.id,{title,body});
       li.save().then(()=>res.json({message : "Task Updated"}));
    }
    
} catch (error) {
    console.log("Error");
}
});










module.exports = router;

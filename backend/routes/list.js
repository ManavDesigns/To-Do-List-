const router = require("express").Router();
const user = require("../models/user");
const list = require("../models/list");

router.post("/addtask", async (req, res) => {
try {
     const { title, body, email } = req.body;
    const existingUser = await User.finedone({email});
    if(existingUser){
        const list = new list({title,body,user: existingUser});
        await list.save().then(()=>res.status(200).json);
        existingUser.list.push(list);
        existingUser.save();
    }
    
} catch (error) {
    
}

   
}) 










module.exports = router;

const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// SING IN
router.post('/register', async (req, res) => {
    try {
        const { email, username, password } = req.body;
        const hashpassword = bcrypt.hashSync(password);
        const user = new User({ email, username, password: hashpassword });
        await user.save().then(() =>
            res.status(200).json({
                user: user
            })
        );
    } catch (error) {
        res.status(400).json({
            message: "User already exist"
        })
    }
});


// Login

router.post('/signin', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(400).json({ message: "Please sign up first" })
        }
        const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);

        if (!isPasswordCorrect) {
           return res.status(400).json({ message: "password is not correct" })
        }

        const { password, ...others } = user._doc;
        return res.status(200).json({ user: others });

    } catch (error) {
       
       return  res.status(500).json({ message: "Login failed" });

    }
});



module.exports = router;
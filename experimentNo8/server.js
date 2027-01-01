// server.js

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/myDB")

.then(() => {
    console.log("MongoDB Connected");
})

.catch((err) => {
    console.log(err);
});


// Schema
const userSchema = new mongoose.Schema({

    name: String,
    age: Number

});


// Model
const User = mongoose.model("User", userSchema);




// CREATE
app.post("/add", async (req, res) => {

    const user = new User({

        name: req.body.name,
        age: req.body.age

    });

    const savedUser = await user.save();

    res.json(savedUser);

});




// READ
app.get("/users", async (req, res) => {

    const users = await User.find();

    res.json(users);

});




// UPDATE
app.put("/update/:id", async (req, res) => {

    const updatedUser = await User.findByIdAndUpdate(

        req.params.id,

        {
            name: req.body.name,
            age: req.body.age
        },

        { new: true }

    );

    res.json(updatedUser);

});




// DELETE
app.delete("/delete/:id", async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.json({
        message: "User Deleted"
    });

});




// Server
app.listen(5000, () => {

    console.log("Server Running On Port 5000");

});
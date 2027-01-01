const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("Database Connected");
});


// Schema
const studentSchema = new mongoose.Schema({

    name: String,
    course: String,
    age: Number

});


// Model
const Student = mongoose.model("Student", studentSchema);



// INSERT DATA
app.post("/students", async (req, res) => {

    const student = new Student(req.body);

    const result = await student.save();

    res.json(result);

});



// FETCH DATA
app.get("/students", async (req, res) => {

    const data = await Student.find();

    res.json(data);

});



// UPDATE DATA
app.put("/students/:id", async (req, res) => {

    const updatedData = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updatedData);

});



// DELETE DATA
app.delete("/students/:id", async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.json({
        message: "Data Deleted Successfully"
    });

});



// Server
app.listen(5000, () => {

    console.log("Server Started");

});
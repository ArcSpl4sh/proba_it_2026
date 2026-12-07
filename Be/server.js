import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT;

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("in db");}).catch((e) => console.error('mongo err', err));

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
})
const userModel = new mongoose.Model('users', userSchema);

app.post("/user-post", (req, res) => {
    userModel.create({
        name: req.body.name,
        parola: req.body.parola,
    });

    res.status().send()
})

app.listen(PORT, () => {
    console.log("S-a dat startul la port");
})
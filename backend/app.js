const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PORT = 3001;
const app = express();
const userModel = require("./model/Users");
app.use(cors());
app.use(express.json());
mongoose.connect(`mongodb://localhost:27017/crud`);

//create an new user
app.post("/createUsers", (req, res) => {
  userModel
    .create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

//read the user
app.get("/", (req, res) => {
  userModel
    .find({})
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

//update the user
app.get("/getUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findById({ _id: id })
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});
app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findByIdAndUpdate(
      { _id: id },
      { name: req.body.name, email: req.body.email, age: req.body.age }
    )
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

//delete user
app.delete("/deleteUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findByIdAndDelete({ _id: id })
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

app.listen(PORT, () => {
  console.log(`App is running in post ${PORT}`);
});

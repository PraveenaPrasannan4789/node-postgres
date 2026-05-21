const express = require("express");
const app = express();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("./queries");

app.use(express.json());

// Routes-users
app.post("/users", createUser);
app.get("/users", getUsers);
app.get("/users/:id", getUserById);
app.put("/users/:id", updateUser);
app.delete("/users/:id", deleteUser);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

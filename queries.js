const pool = require("./db");

// CREATE
const createUser = async (req, res) => {
  const { name, email, age } = req.body;

  const result = await pool.query(
    "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
    [name, email, age],
  );

  res.json(result.rows[0]);
};

// READ
const getUsers = async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
};

// READ BY ID
const getUserById = async (req, res) => {
  const id = req.params.id;

  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

  res.json(result.rows[0]);
};

// UPDATE
const updateUser = async (req, res) => {
  const id = req.params.id;
  const { name, email, age } = req.body;

  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *",
    [name, email, age, id],
  );

  res.json(result.rows[0]);
};

// DELETE
const deleteUser = async (req, res) => {
  const id = req.params.id;

  await pool.query("DELETE FROM users WHERE id=$1", [id]);

  res.json({ message: "User deleted" });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};

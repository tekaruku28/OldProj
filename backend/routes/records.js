const express = require("express");
const jwt = require("jsonwebtoken");
const Record = require("../models/Record");

const router = express.Router();

// Middleware: verify token
function auth(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token.split(" ")[1], "secretkey");
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
}

// CRUD
router.get("/", auth, async (req, res) => {
  const records = await Record.findAll({ where: { userId: req.user.id } });
  res.json(records);
});

router.post("/", auth, async (req, res) => {
  const { fromCountry, departureTime, destination, arrivalTime, planeType, price } = req.body;
  console.log("Received data:", req.body);
  console.log("User ID:", req.user.id);
  try {
    const record = await Record.create({ userId: req.user.id, fromCountry, departureTime, destination, arrivalTime, planeType, price });
    console.log("Created record:", record);
    res.json(record);
  } catch (error) {
    console.log("Error creating record:", error);
    res.status(500).json({ msg: "Error creating record" });
  }
});

router.put("/:id", auth, async (req, res) => {
  const { fromCountry, departureTime, destination, arrivalTime, planeType, price } = req.body;
  const [affectedRows] = await Record.update(
    { fromCountry, departureTime, destination, arrivalTime, planeType, price },
    { where: { id: req.params.id, userId: req.user.id } }
  );
  if (affectedRows > 0) {
    const record = await Record.findByPk(req.params.id);
    res.json(record);
  } else {
    res.status(404).json({ msg: "Record not found" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  const deletedRows = await Record.destroy({ where: { id: req.params.id, userId: req.user.id } });
  if (deletedRows > 0) {
    res.json({ msg: "Deleted" });
  } else {
    res.status(404).json({ msg: "Record not found" });
  }
});

module.exports = router;

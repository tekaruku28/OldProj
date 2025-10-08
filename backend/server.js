const express = require("express");
const sequelize = require("./db");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const recordRoutes = require("./routes/records");

const User = require("./models/User");
const Record = require("./models/Record");

// Associations
User.hasMany(Record, { foreignKey: 'userId' });
Record.belongsTo(User, { foreignKey: 'userId' });

const app = express();
app.use(express.json());
app.use(cors());

// Serve static files from frontend directory
app.use(express.static('frontend'));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);

// Connect MySQL
sequelize.sync()
  .then(() => {
    console.log("MySQL Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch(err => console.log(err));

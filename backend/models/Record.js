const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./User');

const Record = sequelize.define('Record', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  fromCountry: {
    type: DataTypes.STRING,
    allowNull: false
  },
  departureTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  destination: {
    type: DataTypes.STRING,
    allowNull: false
  },
  arrivalTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  planeType: {
    type: DataTypes.ENUM('First Class', 'Business Class', 'Premium Economy', 'Economy Class'),
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
});

module.exports = Record;

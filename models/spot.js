const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Spot = sequelize.define('Spot', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true  // gym / football ground / workspace etc.
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  image: {
  type: DataTypes.STRING,
  allowNull: true
  }
});

module.exports = Spot;

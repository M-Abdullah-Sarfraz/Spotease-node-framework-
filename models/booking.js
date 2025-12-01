const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Spot = require("./spot");

const Booking = sequelize.define("Booking", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  spotId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  startTime: {
    type: DataTypes.STRING,
    allowNull: true
  },
  endTime: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM("pending", "confirmed", "cancelled"),
    defaultValue: "confirmed"
  }
});

// relationships
Booking.belongsTo(Spot, { foreignKey: "spotId" });
Spot.hasMany(Booking, { foreignKey: "spotId" });

module.exports = Booking;

const Booking = require("../models/booking");
const Spot = require("../models/spot");
const { Op } = require("sequelize");

exports.createBooking = async (req, res) => {
  try {
    const { userId, spotId, date, startTime, endTime } = req.body;

    // 1. Check if spot exists
    const spot = await Spot.findByPk(spotId);
    if (!spot) return res.status(404).json({ message: "Spot not found" });

    // 2. Check for overlapping booking
    const conflict = await Booking.findOne({
      where: {
        spotId,
        date,
        [Op.or]: [
          {
            startTime: { [Op.between]: [startTime, endTime] }
          },
          {
            endTime: { [Op.between]: [startTime, endTime] }
          }
        ]
      }
    });

    if (conflict) {
      return res.status(400).json({
        message: "Spot is already booked for this time slot"
      });
    }

    // 3. Create booking
    const booking = await Booking.create({
      userId,
      spotId,
      date,
      startTime,
      endTime
    });

    res.json({ message: "Booking created", booking });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getBookingsForSpot = async (req, res) => {
  try {
    const spotId = req.params.id;

    const bookings = await Booking.findAll({ where: { spotId } });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.params.userId;

    const bookings = await Booking.findAll({ where: { userId } });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    await booking.update({ status: "cancelled" });

    res.json({ message: "Booking cancelled", booking });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

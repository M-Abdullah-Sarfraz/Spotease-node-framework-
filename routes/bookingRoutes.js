const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

router.post("/create", bookingController.createBooking);
router.get("/spot/:id", bookingController.getBookingsForSpot);
router.get("/user/:userId", bookingController.getUserBookings);
router.put("/cancel/:id", bookingController.cancelBooking);

module.exports = router;

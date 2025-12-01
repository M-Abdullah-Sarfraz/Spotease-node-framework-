const Spot = require('../models/spot');

exports.createSpot = async (req, res) => {
  try {
    const { name, location, category, price, description } = req.body;

    const spot = await Spot.create({
      name,
      location,
      category,
      price,
      description
    });

    res.json({
      message: "Spot created successfully",
      spot
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


exports.getAllSpots = async (req, res) => {
  try {
    const spots = await Spot.findAll();
    res.json(spots);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


exports.getSpotById = async (req, res) => {
  try {
    const { id } = req.params;

    const spot = await Spot.findByPk(id);

    if (!spot) {
      return res.status(404).json({ message: "Spot not found" });
    }

    res.json(spot);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


exports.updateSpot = async (req, res) => {
  try {
    const { id } = req.params;
    
    const spot = await Spot.findByPk(id);
    if (!spot) {
      return res.status(404).json({ message: "Spot not found" });
    }

    await spot.update(req.body);

    res.json({
      message: "Spot updated successfully",
      spot
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteSpot = async (req, res) => {
  try {
    const { id } = req.params;

    const spot = await Spot.findByPk(id);
    if (!spot) {
      return res.status(404).json({ message: "Spot not found" });
    }

    await spot.destroy();

    res.json({ message: "Spot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


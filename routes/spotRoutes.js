const express = require('express');
const upload = require("../middleware/upload"); // multer file
const router = express.Router();
const {
  createSpot,
  getAllSpots,
  getSpotById,
  updateSpot,
  deleteSpot
} = require('../controllers/spotController');

router.post('/create', createSpot);
router.get('/', getAllSpots);
router.get('/:id', getSpotById);
router.put('/:id', updateSpot);
router.delete('/:id', deleteSpot);

module.exports = router;

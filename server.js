    const express = require('express');
    const { connectDB, sequelize } = require('./config/db');
    const userRoutes = require('./routes/userRoutes');
    require('dotenv').config();
    const cors = require('cors');

    const app = express();
    app.use(express.json());

    // Allow frontend access
    app.use(cors());

    // Connect Database
    connectDB();
    sequelize.sync()


    // Routes
    app.use('/api/users', userRoutes);

    const PORT = process.env.PORT;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

    const spotRoutes = require('./routes/spotRoutes');
    app.use('/api/spots', spotRoutes);

    const bookingRoutes = require("./routes/bookingRoutes");
    app.use("/api/bookings", bookingRoutes);

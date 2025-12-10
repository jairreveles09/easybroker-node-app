const express = require("express");
const cors = require("cors");
const propertiesRoutes = require("./routes/properties.routes");
const leadsRoutes = require("./routes/leads.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Rutas
app.use("/api/properties", propertiesRoutes);
app.use("/api/leads", leadsRoutes);

module.exports = app;

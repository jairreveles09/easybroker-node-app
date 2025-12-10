const express = require("express");
const router = express.Router();
const { getProperties, getPropertyById } = require("../controllers/properties.controller");

router.get("/", getProperties);
router.get("/:id", getPropertyById);

module.exports = router;

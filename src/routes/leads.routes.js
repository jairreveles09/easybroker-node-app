const express = require("express");
const router = express.Router();
const { createLead } = require("../controllers/leads.controller");

router.post("/", createLead);

module.exports = router;

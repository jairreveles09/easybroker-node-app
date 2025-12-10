const { callEasyBroker } = require("../services/easybroker.service");

async function createLead(req, res) {
  try {
    const data = await callEasyBroker("post", "/leads", req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { createLead };

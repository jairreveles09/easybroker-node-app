const { callEasyBroker } = require("../services/easybroker.service");

async function getProperties(req, res) {
  try {
    const params = req.query;
    const data = await callEasyBroker("get", "/properties", null, params);
    res.json(data);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function getPropertyById(req, res) {
  try {
    const data = await callEasyBroker("get", `/properties/${req.params.id}`);
    res.json(data);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { getProperties, getPropertyById };

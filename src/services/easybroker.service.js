const axios = require("axios");

const API_KEY = process.env.EASYBROKER_API_KEY;
const BASE_URL = process.env.BASE_URL;

async function callEasyBroker(method, endpoint, data = null, params = {}) {
  try {
    const response = await axios({
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {
        "X-Authorization": API_KEY
      },
      data,
      params,
      timeout: 15000
    });

    return response.data;
  } catch (error) {
    throw {
      status: error.response?.status || 500,
      message: (error.response?.data) ? error.response.data : error.message
    };
  }
}

module.exports = { callEasyBroker };

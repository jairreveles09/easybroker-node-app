require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Variables
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.EASYBROKER_API_KEY;


// Función para llamar a EasyBroker

async function callEasyBroker(method, endpoint, data = null, params = {}) {
  try {
    const response = await axios({
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {
        'X-Authorization': API_KEY
      },
      data,
      params
    });

    return response.data;

  } catch (error) {
    throw {
      status: error.response?.status || 500,
      message: error.response?.data || error.message
    };
  }
}


// ENDPOINTS DE TU API LOCAL


//  Obtener lista de propiedades
app.get('/api/properties', async (req, res) => {
  try {
    const params = req.query;
    const data = await callEasyBroker('get', '/properties', null, params);
    res.json(data);
  } catch (err) {
    res.status(err.status).json({ error: err.message });
  }
});

//  Obtener detalle de una propiedad
app.get('/api/properties/:id', async (req, res) => {
  try {
    const data = await callEasyBroker('get', `/properties/${req.params.id}`);
    res.json(data);
  } catch (err) {
    res.status(err.status).json({ error: err.message });
  }
});

//  Crear un lead
app.post('/api/leads', async (req, res) => {
  try {
    const data = await callEasyBroker('post', '/leads', req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(err.status).json({ error: err.message });
  }
});

//  Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
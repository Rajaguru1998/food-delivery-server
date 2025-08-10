const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const { getData } = require('./dataService');

app.use(cors());
app.use(bodyParser.json());

app.get('/data', async (req, res) => {
  try {
    const data = await getData();
    res.json(data);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

module.exports = app;
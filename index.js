const express = require('express');
const app = express();

const path = require('path');

app.use(express.json('public'));

app.listen(8000, function() {
  console.log('Aplicación disponible en el puerto 8000');
});

app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'public/index.html'))
});
// Importamos la librería Express
const express = require('express');
const morgan = require("morgan");
// Importamos nuestras funciones de la calculadora
const { sumar, restar, multiplicar } = require('./calculadora');
const { status } = require('express/lib/response');

// Creamos la aplicación de Express
const app = express();

// Vamos a utilizar morgan en el formato combined
app.use(morgan('combined'));
// Definimos el puerto. Render nos lo dará en una variable de entorno,
// si no, usamos el 3000 para local.
const PORT = process.env.PORT || 3000;

// Definimos una ruta "Home" (/)
app.get('/', (req, res) => {
  res.send('¡Hola Mundo! Este es nuestro servidor de calculadora.');
});

// Definimos una ruta para sumar
app.get('/sumar', (req, res) => {
  // Obtenemos 'a' y 'b' de la URL (query parameters)
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  
  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }

  const resultado = sumar(a, b);
  res.send(`El resultado de sumar ${a} + ${b} es ${resultado}`);
});

// Definimos una ruta para restar
app.get('/restar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = restar(a, b);
  res.send(`El resultado de restar ${a} - ${b} es ${resultado}`);
});

// Definimos una ruta para multiplicar
app.get('/multiplicar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = multiplicar(a, b);
  res.send(`El resultado de multiplicar ${a} * ${b} es ${resultado}`);
});


app.get('/mensaje', (req, res) => {
  res.send('¡Este es un mensaje desde la ruta /mensaje!');
});

app.get('/health', (req, res)=>{
  res.json({
    status: 'UP',
    timestamp: new Date(),
    uptime: process.uptime()
   })
});


// Ponemos el servidor a "escuchar" en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
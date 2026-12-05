// API REST - Muestra el nombre y la cancion favorita
// Hoja de Trabajo 1 - AYD1 - Escuela de Vacaciones Diciembre 2026
// Autor: Pablo Roberto Garcia Sanun - Carnet 202300448

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = "1.0.0";

// Ruta raiz: muestra el nombre junto con el nombre de la cancion favorita
app.get("/", (req, res) => {
  res.json({
    nombre: "Pablo Roberto Garcia Sanun",
    cancion: "Mia de Victor Mendivil y Gabito Ballesteros",
  });
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT} (v${VERSION})`);
});

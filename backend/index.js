const express = require('express');
const cors = require('cors');
const supabase = require('./supabase'); // Importamos lo que ya creaste

const app = express();
app.use(cors());
app.use(express.json());

// 1. Ruta para obtener las citas de la base de datos
app.get('/api/citas', async (req, res) => {
  const { data, error } = await supabase.from('Citas').select('*');
  if (error) return res.status(400).json(error);
  res.json(data);
});

// 2. Ruta para guardar una cita nueva
app.post('/api/citas', async (req, res) => {
    console.log("Recibido en el servidor:", req.body); // Esto nos ayuda a ver qué datos llegan
  const { data, error } = await supabase.from('Citas').insert([req.body]).select();
  if (error) {
    console.error("Error al guardar:", error);
    return res.status(400).json(error);
  }
  res.json(data[0]);
  console.log(error ? "Error al guardar:" : "Cita guardada:", error || data[0]); // Esto nos confirma si se guardó o no
  console.log("Cita guardada:", data[0]);
});

// 3. Ruta para borrar
app.delete('/api/citas/:id', async (req, res) => {
  const { error } = await supabase.from('Citas').delete().eq('id', req.params.id);
  if (error) return res.status(400).json(error);
  res.json({ message: 'Eliminada correctamente' });
});

app.get('/api/especialidades', async (req, res) => {
    console.log("Solicitud de especialidades recibida"); // Esto nos confirma que la ruta se está llamando
   const { data, error } = await supabase.from('Especialidades').select('id,nombre');
   if (error) {
     console.error("Error al obtener especialidades:", error);
     return res.status(400).json(error);
   }
   console.log("Especialidades obtenidas:", data); // Esto nos muestra lo que se obtuvo de la base de datos
   res.json(data);
});

app.listen(3000, () => {
  console.log('Servidor de Sara corriendo en http://localhost:3000');
});
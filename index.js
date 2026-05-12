const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*' }
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('✅ Servidor funcionando correctamente');
});

// Rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/servicios', require('./routes/servicios.routes'));
app.use('/api/solicitudes', require('./routes/solicitudes.routes'));
app.use('/api/calificaciones', require('./routes/calificaciones.routes'));

// Socket.io - Chat básico
io.on('connection', (socket) => {
    console.log('Usuario conectado:', socket.id);

    socket.on('unirse', (sala) => {
        socket.join(sala);
        console.log(`Usuario unido a sala: ${sala}`);
    });

    socket.on('mensaje', ({ sala, mensaje, usuario }) => {
        io.to(sala).emit('mensaje', { mensaje, usuario, hora: new Date().toLocaleTimeString() });
    });

    socket.on('disconnect', () => {
        console.log('Usuario desconectado:', socket.id);
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ ¡CONEXIÓN EXITOSA!'))
    .catch(err => console.log('❌ Error de conexión:', err.message));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`📡 Servidor en puerto ${PORT}`);
});
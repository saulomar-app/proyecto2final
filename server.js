const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Cargar usuarios
function loadUsers() {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'users.json'), 'utf8');
        return JSON.parse(data).users;
    } catch (error) {
        console.log('Error cargando users.json:', error.message);
        return [];
    }
}

let users = loadUsers();

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta de login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    
    if (!user) {
        return res.json({ success: false, message: 'Usuario no encontrado' });
    }
    
    bcrypt.compare(password, user.password, (err, result) => {
        if (err) {
            return res.json({ success: false, message: 'Error al verificar contraseña' });
        }
        
        if (result) {
            res.json({ success: true, message: 'Login exitoso', username: user.username });
        } else {
            res.json({ success: false, message: 'Contraseña incorrecta' });
        }
    });
});

// Ruta de registro
app.post('/api/register', (req, res) => {
    const { username, password } = req.body;
    
    if (users.find(u => u.username === username)) {
        return res.json({ success: false, message: 'El usuario ya existe' });
    }
    
    bcrypt.hash(password, 10, (err, hash) => {
        if (err) {
            return res.json({ success: false, message: 'Error al encriptar contraseña' });
        }
        
        const newUser = {
            username,
            password: hash,
            securityQuestion: '¿Pregunta de seguridad?',
            securityAnswer: 'respuesta'
        };
        
        users.push(newUser);
        
        fs.writeFileSync(
            path.join(__dirname, 'users.json'),
            JSON.stringify({ users }, null, 2),
            'utf8'
        );
        
        res.json({ success: true, message: 'Usuario registrado exitosamente' });
    });
});

// ==============================================
// SISTEMA DE RECUPERACIÓN DE CONTRASEÑA
// ==============================================

// Ruta para iniciar recuperación
app.post('/api/recover-password', (req, res) => {
    const { username } = req.body;
    console.log('Solicitud de recuperación para:', username);
    
    const user = users.find(u => u.username === username);
    
    if (!user) {
        return res.json({ 
            success: false, 
            message: '❌ Usuario no encontrado' 
        });
    }
    
    res.json({ 
        success: true, 
        securityQuestion: user.securityQuestion,
        message: '✅ Usuario verificado'
    });
});

// Ruta para verificar respuesta de seguridad
app.post('/api/verify-security-answer', (req, res) => {
    const { username, answer } = req.body;
    console.log('Verificando respuesta para:', username);
    
    const user = users.find(u => u.username === username);
    
    if (!user) {
        return res.json({ 
            success: false, 
            message: '❌ Usuario no encontrado' 
        });
    }
    
    // Comparar respuestas (case insensitive)
    if (user.securityAnswer.toLowerCase() === answer.toLowerCase()) {
        res.json({ 
            success: true, 
            message: '✅ Respuesta correcta' 
        });
    } else {
        res.json({ 
            success: false, 
            message: '❌ Respuesta incorrecta' 
        });
    }
});

// Ruta para resetear contraseña
app.post('/api/reset-password', (req, res) => {
    const { username, newPassword } = req.body;
    console.log('Reseteando contraseña para:', username);
    
    const userIndex = users.findIndex(u => u.username === username);
    
    if (userIndex === -1) {
        return res.json({ 
            success: false, 
            message: '❌ Usuario no encontrado' 
        });
    }
    
    // Encriptar nueva contraseña
    bcrypt.hash(newPassword, 10, (err, hash) => {
        if (err) {
            return res.json({ 
                success: false, 
                message: '❌ Error al encriptar contraseña' 
            });
        }
        
        // Actualizar contraseña
        users[userIndex].password = hash;
        
        // Guardar en archivo
        fs.writeFileSync(
            path.join(__dirname, 'users.json'),
            JSON.stringify({ users }, null, 2),
            'utf8'
        );
        
        console.log('✅ Contraseña actualizada para:', username);
        res.json({ 
            success: true, 
            message: '✅ Contraseña actualizada exitosamente' 
        });
    });
});

// ==============================================
// FIN SISTEMA DE RECUPERACIÓN
// ==============================================

// Servir archivos HTML
app.get('/:page', (req, res) => {
    const page = req.params.page;
    const filePath = path.join(__dirname, 'public', page);
    
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Página no encontrada');
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`=== Servidor iniciado ===`);
    console.log(`Hora: ${new Date().toLocaleString()}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log(`Directorio actual: ${__dirname}`);
    console.log(`Directorio public: ${path.join(__dirname, 'public')}`);
    console.log(`=========================`);
    console.log('Usuarios cargados:', users.length);
});
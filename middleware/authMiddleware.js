const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Leer el token del header 'Authorization'
    const authHeader = req.header('Authorization');
    if (!authHeader) return res.status(401).json({ mensaje: "Acceso no autorizado" });

    const token = authHeader.split(' ')[1]; // El formato suele ser "Bearer TOKEN"
    
    try {
        const cifrado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = cifrado; // Guardamos los datos del usuario en la petición
        next(); // Continuar a la siguiente función
    } catch (error) {
        res.status(401).json({ mensaje: "Token no válido" });
    }
};
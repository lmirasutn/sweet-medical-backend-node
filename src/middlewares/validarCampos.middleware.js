export const validarCampos = (camposRequeridos) => (req, res, next) => {
    const camposFaltantes = camposRequeridos.filter(campo => !req.body?.[campo]);
    if (camposFaltantes.length > 0) {
        return res.status(400).json({ error: `Faltan campos obligatorios: ${camposFaltantes.join(', ')}` });
    }
    next();
};

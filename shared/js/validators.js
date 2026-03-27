export const validatePaymentForm = (data) => {
    const errors = [];
    if (!data.descripcion || data.descripcion.trim() === '') {
        errors.push("La descripción es obligatoria.");
    }
    if (isNaN(data.monto) || data.monto <= 0) {
        errors.push("El monto debe ser numérico y mayor a 0.");
    }
    if (!['alta', 'media', 'baja'].includes(data.prioridad)) {
        errors.push("Debe seleccionar una prioridad válida.");
    }
    if (!data.fechaLimite) {
        errors.push("Debe seleccionar una fecha límite.");
    }
    return errors;
};

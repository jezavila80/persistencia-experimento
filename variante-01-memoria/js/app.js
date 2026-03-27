import { PendingPayment } from '../../shared/js/model.js';
import { validatePaymentForm } from '../../shared/js/validators.js';
import { renderPaymentsList, showError, clearForm } from '../../shared/js/ui.js';
import * as storage from './storage.js';

let payments = [];

const loadPayments = async () => {
    try {
        payments = await storage.getAll();
        renderPaymentsList(payments, togglePayment, deletePayment);
    } catch (error) {
        console.error("Error cargando pendientes:", error);
    }
};

const handleAddPayment = async (e) => {
    e.preventDefault();
    
    const data = {
        descripcion: document.getElementById('descripcion').value,
        monto: parseFloat(document.getElementById('monto').value),
        prioridad: document.getElementById('prioridad').value,
        fechaLimite: document.getElementById('fechaLimite').value
    };
    
    const errors = validatePaymentForm(data);
    if (errors.length > 0) {
        showError('form-error', errors);
        return;
    }
    
    const newPayment = new PendingPayment(
        data.descripcion, 
        data.monto, 
        data.prioridad, 
        data.fechaLimite
    );
    
    try {
        await storage.add(newPayment);
        clearForm('payment-form');
        // Reset inputs to default manually if you want, clearForm does the job mostly.
        document.getElementById('prioridad').value = 'media';
        await loadPayments();
    } catch (error) {
        showError('form-error', 'Error al guardar el pendiente.');
        console.error(error);
    }
};

const togglePayment = async (id) => {
    try {
        await storage.togglePaid(id);
        await loadPayments();
    } catch (error) {
        console.error("Error cambiando estado:", error);
    }
};

const deletePayment = async (id) => {
    try {
        await storage.remove(id);
        await loadPayments();
    } catch (error) {
        console.error("Error eliminando pendiente:", error);
    }
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('payment-form');
    if (form) {
        form.addEventListener('submit', handleAddPayment);
    }
    
    loadPayments();
});

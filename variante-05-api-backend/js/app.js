import { PendingPayment } from '../../shared/js/model.js';
import { validatePaymentForm } from '../../shared/js/validators.js';
import { renderPaymentsList, showError, clearForm, renderCalendar, initFormUI } from '../../shared/js/ui.js';
import * as storage from './storage.js';

let payments = [];

const loadPayments = async () => {
    try {
        payments = await storage.getAll();
        renderPaymentsList(payments, togglePayment, deletePayment);
    } catch (error) {
        console.error("Error cargando pendientes:", error);
    } finally {
        renderCalendar(payments);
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
    
    const isMeses = document.getElementById('es-meses').checked;
    const cantidadMeses = parseInt(document.getElementById('cantidad-meses').value) || 1;
    
    if (isMeses && cantidadMeses < 2) {
        showError('form-error', 'La cantidad de meses debe ser mayor a 1.');
        return;
    }

    try {
        if (isMeses) {
            const montoDividido = data.monto / cantidadMeses;
            const [year, month, day] = data.fechaLimite.split('-').map(Number);
            
            for (let i = 0; i < cantidadMeses; i++) {
                // Avanzamos 'i' meses desde la fecha elegida
                const d = new Date(year, month - 1 + i, day);
                const m = String(d.getMonth() + 1).padStart(2, '0');
                const dd = String(d.getDate()).padStart(2, '0');
                const fechaCalculada = `${d.getFullYear()}-${m}-${dd}`;
                
                const newPayment = new PendingPayment(
                    data.descripcion, 
                    montoDividido, 
                    data.prioridad, 
                    fechaCalculada,
                    false,
                    null,
                    i + 1,
                    cantidadMeses
                );
                await storage.add(newPayment);
            }
        } else {
            const newPayment = new PendingPayment(
                data.descripcion, 
                data.monto, 
                data.prioridad, 
                data.fechaLimite
            );
            await storage.add(newPayment);
        }
        
        clearForm('payment-form');
        document.getElementById('prioridad').value = 'media';
        await loadPayments();
    } catch (error) {
        showError('form-error', 'Error al guardar el pendiente. Verifica la conexión con la API.');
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
    initFormUI();
    const form = document.getElementById('payment-form');
    if (form) {
        form.addEventListener('submit', handleAddPayment);
    }
    
    loadPayments();
});

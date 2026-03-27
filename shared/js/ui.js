import { formatCurrency, formatDate } from './utils.js';

export const renderPaymentsList = (payments, onTogglePaid, onDelete) => {
    const listElement = document.getElementById('payments-list');
    listElement.innerHTML = '';
    
    if (payments.length === 0) {
        listElement.innerHTML = '<li class="empty-state">No hay pendientes registrados</li>';
        updateStats(payments);
        return;
    }
    
    // Sort logic could go here, for now rely on input order or storage order
    payments.forEach(payment => {
        const li = document.createElement('li');
        li.className = `payment-item priority-${payment.prioridad} ${payment.pagado ? 'is-paid' : ''}`;
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'payment-info';
        
        const titleSpan = document.createElement('span');
        titleSpan.className = 'payment-title';
        titleSpan.textContent = payment.descripcion;
        if(payment.pagado) {
            titleSpan.style.textDecoration = 'line-through';
        }
        
        const detailsSpan = document.createElement('span');
        detailsSpan.className = 'payment-details';
        detailsSpan.innerHTML = `<strong>${formatCurrency(payment.monto)}</strong> &bull; Vence: ${formatDate(payment.fechaLimite)}`;
        
        infoDiv.appendChild(titleSpan);
        infoDiv.appendChild(detailsSpan);
        
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'payment-actions';
        
        const toggleBtn = document.createElement('button');
        toggleBtn.className = `btn btn-toggle ${payment.pagado ? 'btn-paid' : 'btn-unpaid'}`;
        toggleBtn.textContent = payment.pagado ? 'Pagado' : 'Pendiente';
        toggleBtn.onclick = () => onTogglePaid(payment.id);
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-delete btn-danger';
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.onclick = () => onDelete(payment.id);
        
        actionsDiv.appendChild(toggleBtn);
        actionsDiv.appendChild(deleteBtn);
        
        li.appendChild(infoDiv);
        li.appendChild(actionsDiv);
        
        listElement.appendChild(li);
    });
    
    updateStats(payments);
};

export const updateStats = (payments) => {
    const total = payments.reduce((acc, p) => acc + p.monto, 0);
    const pendingTotal = payments.filter(p => !p.pagado).reduce((acc, p) => acc + p.monto, 0);
    
    document.getElementById('stat-total-amount').textContent = formatCurrency(total);
    document.getElementById('stat-pending-amount').textContent = formatCurrency(pendingTotal);
};

export const showError = (containerId, messages) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = Array.isArray(messages) ? messages.join('<br>') : messages;
    container.classList.add('visible');
    
    setTimeout(() => {
        container.classList.remove('visible');
        container.innerHTML = '';
    }, 4000);
};

export const clearForm = (formId) => {
    const form = document.getElementById(formId);
    if (form) form.reset();
};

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
        titleSpan.innerHTML = payment.descripcion;
        
        if (payment.totalMeses && payment.totalMeses > 1) {
            titleSpan.innerHTML += ` <span class="meses-badge">${payment.mesActual}/${payment.totalMeses}</span>`;
        }
        
        if (payment.pagado) {
            titleSpan.style.textDecoration = 'line-through';
            titleSpan.style.opacity = '0.6';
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
    const totalCount = payments.length;
    
    document.getElementById('stat-total-amount').textContent = formatCurrency(total);
    document.getElementById('stat-pending-amount').textContent = formatCurrency(pendingTotal);
    
    const countEl = document.getElementById('stat-total-count');
    if (countEl) countEl.textContent = totalCount;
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
    if (form) {
        form.reset();
        const container = document.getElementById('meses-container');
        if (container) container.style.display = 'none';
    }
};

let currentCalendarDate = new Date(); // Global state for the calendar view

export const renderCalendar = (payments) => {
    const container = document.getElementById('calendar-container');
    if (!container) return;
    
    const now = new Date();
    const currentYear = currentCalendarDate.getFullYear();
    const currentMonth = currentCalendarDate.getMonth();
    
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    
    const monthName = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' }).format(currentCalendarDate);
    
    // Agrupar pendientes por fecha YYYY-MM-DD
    const paymentsByDate = payments.reduce((acc, p) => {
        if (!p.fechaLimite || p.pagado) return acc;
        acc[p.fechaLimite] = (acc[p.fechaLimite] || 0) + 1;
        return acc;
    }, {});

    let html = `
        <div class="calendar">
            <div class="calendar-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <button id="cal-prev" class="btn btn-sm" style="padding: 0.2rem 0.6rem; background: var(--surface-color); color: var(--text-primary); border: 1px solid var(--border-color); cursor: pointer; border-radius: 4px;">&lt;</button>
                <h3 style="margin: 0; text-transform: capitalize; font-size: 1.125rem;">${monthName}</h3>
                <button id="cal-next" class="btn btn-sm" style="padding: 0.2rem 0.6rem; background: var(--surface-color); color: var(--text-primary); border: 1px solid var(--border-color); cursor: pointer; border-radius: 4px;">&gt;</button>
            </div>
            <div class="calendar-grid">
                <div class="calendar-day-name">Do</div>
                <div class="calendar-day-name">Lu</div>
                <div class="calendar-day-name">Ma</div>
                <div class="calendar-day-name">Mi</div>
                <div class="calendar-day-name">Ju</div>
                <div class="calendar-day-name">Vi</div>
                <div class="calendar-day-name">Sa</div>
    `;

    for (let i = 0; i < firstDayOfMonth; i++) {
        html += `<div class="calendar-day empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const m = String(currentMonth + 1).padStart(2, '0');
        const d = String(day).padStart(2, '0');
        const dateStr = `${currentYear}-${m}-${d}`;

        const isToday = (now.getFullYear() === currentYear && now.getMonth() === currentMonth && now.getDate() === day);
        const count = paymentsByDate[dateStr] || 0;
        
        let classes = 'calendar-day';
        if (isToday) classes += ' is-today';
        if (count > 0) classes += ' has-payments';
        
        html += `
            <div class="${classes}" title="${count > 0 ? `${count} pagos pendientes` : ''}">
                <span class="day-number">${day}</span>
                ${count > 0 ? `<span class="payment-count-badge">${count}</span>` : ''}
            </div>
        `;
    }

    html += `</div></div>`;
    container.innerHTML = html;

    // Asignar eventos a los botones de navegación
    document.getElementById('cal-prev').addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderCalendar(payments);
    });
    
    document.getElementById('cal-next').addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderCalendar(payments);
    });
};

export const initFormUI = () => {
    const checkbox = document.getElementById('es-meses');
    const container = document.getElementById('meses-container');
    const input = document.getElementById('cantidad-meses');
    
    if (checkbox && container) {
        checkbox.addEventListener('change', (e) => {
            container.style.display = e.target.checked ? 'block' : 'none';
            if (!e.target.checked && input) {
                input.value = '';
            }
        });
    }
};

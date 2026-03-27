import { generateId } from './utils.js';

export class PendingPayment {
    constructor(descripcion, monto, prioridad, fechaLimite, pagado = false, id = null) {
        this.id = id || generateId();
        this.descripcion = descripcion;
        this.monto = Number(monto);
        this.prioridad = prioridad;
        this.fechaLimite = fechaLimite;
        this.pagado = pagado;
    }
}

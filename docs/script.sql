-- Script de creación de tabla para la entidad Pending Payment
-- Preparado para bases de datos MySQL / MariaDB

CREATE TABLE pending_payment (
    id VARCHAR(50) PRIMARY KEY,
    descripcion VARCHAR(255) NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    prioridad ENUM('alta', 'media', 'baja') NOT NULL DEFAULT 'media',
    fecha_limite DATE NOT NULL,
    pagado BOOLEAN NOT NULL DEFAULT FALSE,
    mes_actual INT NOT NULL DEFAULT 1,
    total_meses INT NOT NULL DEFAULT 1,
    
    -- Restricciones lógicas recomendadas
    CONSTRAINT chk_monto_positivo CHECK (monto > 0),
    CONSTRAINT chk_meses_validos CHECK (mes_actual <= total_meses AND mes_actual > 0 AND total_meses > 0)
);

-- Ejemplos de inserción de datos:
-- INSERT INTO pending_payment (id, descripcion, monto, prioridad, fecha_limite, pagado, mes_actual, total_meses)
-- VALUES ('18f3a3x7zqw', 'Pago de Luz', 550.00, 'alta', '2026-04-15', FALSE, 1, 1);

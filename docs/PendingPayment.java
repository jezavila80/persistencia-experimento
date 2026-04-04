import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Modelo de datos para representar un Pago Pendiente (Pending Payment).
 */
public class PendingPayment {
    
    private String id;
    private String descripcion;
    private BigDecimal monto;
    private Prioridad prioridad;
    private LocalDate fechaLimite;
    private Boolean pagado;
    private Integer mesActual;
    private Integer totalMeses;

    /**
     * Enum principal para definir los niveles de urgencia o prioridad de un pago.
     */
    public enum Prioridad {
        alta,
        media,
        baja
    }

    /**
     * Constructor vacío requerido para serialización (ej. frameworks como Spring, Jackson, Hibernate).
     */
    public PendingPayment() {
    }

    /**
     * Constructor con todos los campos.
     */
    public PendingPayment(String id, String descripcion, BigDecimal monto, Prioridad prioridad, 
                          LocalDate fechaLimite, Boolean pagado, Integer mesActual, Integer totalMeses) {
        this.id = id;
        this.descripcion = descripcion;
        this.monto = monto;
        this.prioridad = prioridad;
        this.fechaLimite = fechaLimite;
        this.pagado = pagado;
        this.mesActual = mesActual;
        this.totalMeses = totalMeses;
    }

    // --- Getters y Setters ---

    public String getId() { 
        return id; 
    }
    
    public void setId(String id) { 
        this.id = id; 
    }

    public String getDescripcion() { 
        return descripcion; 
    }
    
    public void setDescripcion(String descripcion) { 
        this.descripcion = descripcion; 
    }

    public BigDecimal getMonto() { 
        return monto; 
    }
    
    public void setMonto(BigDecimal monto) { 
        this.monto = monto; 
    }

    public Prioridad getPrioridad() { 
        return prioridad; 
    }
    
    public void setPrioridad(Prioridad prioridad) { 
        this.prioridad = prioridad; 
    }

    public LocalDate getFechaLimite() { 
        return fechaLimite; 
    }
    
    public void setFechaLimite(LocalDate fechaLimite) { 
        this.fechaLimite = fechaLimite; 
    }

    public Boolean getPagado() { 
        return pagado; 
    }
    
    public void setPagado(Boolean pagado) { 
        this.pagado = pagado; 
    }

    public Integer getMesActual() { 
        return mesActual; 
    }
    
    public void setMesActual(Integer mesActual) { 
        this.mesActual = mesActual; 
    }

    public Integer getTotalMeses() { 
        return totalMeses; 
    }
    
    public void setTotalMeses(Integer totalMeses) { 
        this.totalMeses = totalMeses; 
    }

    // Opcional: Para facilitar el loggeo y la impresión del objeto.
    @Override
    public String toString() {
        return "PendingPayment{" +
                "id='" + id + '\'' +
                ", descripcion='" + descripcion + '\'' +
                ", monto=" + monto +
                ", prioridad=" + prioridad +
                ", fechaLimite=" + fechaLimite +
                ", pagado=" + pagado +
                ", mesActual=" + mesActual +
                ", totalMeses=" + totalMeses +
                '}';
    }
}

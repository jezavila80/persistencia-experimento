# Diccionario de Datos: PendingPayment

Describe la estructura del objeto principal utilizado en la aplicación "Pendientes de Pago".

| Campo | Tipo Inferido | Descripción Funcional | Obligatorio | Ejemplo de Valor |
| :--- | :--- | :--- | :--- | :--- |
| `id` | String | Identificador único alfanumérico generado en base 36 o UUID. | Sí (Se autogenera en JS si no se pasa) | `"18f3a2b4cd9"` |
| `descripcion` | String | Concepto o nombre del pago pendiente, proveniente del input del usuario. | Sí | `"Pago de luz"` |
| `monto` | Number (Float) | Cantidad a pagar. En el caso de ser a meses, este es el monto divido por mes. | Sí (Mínimo `0.01`) | `500.50` |
| `prioridad` | String (Enum) | Nivel de urgencia. | Sí | `"alta"` \| `"media"` \| `"baja"` |
| `fechaLimite` | String (Date) | Fecha límite para realizar el pago en formato `YYYY-MM-DD`. | Sí | `"2026-04-15"` |
| `pagado` | Boolean | Estado lógico actual. `true` si ya fue marcado como pagado, sino `false`. | Sí (Por defecto JS: `false`) | `false` |
| `mesActual` | Number (Int) | Para pagos a meses sin intereses, el número de pago en iteración actual. | No (Por defecto JS: `1`) | `2` |
| `totalMeses` | Number (Int) | Total de meses/exhibiciones en los que se dividió este pago originalmente. | No (Por defecto JS: `1`) | `6` |

package com.api.finance_dashboard_backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.Data;

@Data
public class TransaccionDTO {
    private Long id;

    @NotNull(message = "Debe indicar la categoría")
    private Long categoriaId;

    @NotNull(message = "El tipo es obligatorio(ingreso/gasto)")
    private String tipo;

    @Positive(message = "El monto debe ser mayor a 0")
    private BigDecimal monto;

    private String descripcion;

    private LocalDate fecha;

}

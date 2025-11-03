package com.api.finance_dashboard_backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import lombok.Data;
import java.time.LocalDate;

@Data
public class PresupuestoDTO {
    private Long id;


    @NotNull(message = "Debe indicar la categoría")
    private Long categoriaId;

    @Positive(message = "El monto límite debe ser mayor a 0")
    private BigDecimal montoLimite;

    private LocalDate fecha;

}

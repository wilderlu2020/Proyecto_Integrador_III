package com.api.finance_dashboard_backend.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class ResumenPresupuestoDTO {
    private String categoria;
    private BigDecimal montoPresupuestado;
    private BigDecimal gastado;
    private BigDecimal diferencia;
}
   

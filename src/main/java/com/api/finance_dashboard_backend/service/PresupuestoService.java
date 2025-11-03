
package com.api.finance_dashboard_backend.service;

import com.api.finance_dashboard_backend.dto.*;
import com.api.finance_dashboard_backend.model.*;
import com.api.finance_dashboard_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PresupuestoService {

    @Autowired
    private PresupuestoRepository presupuestoRepository;

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Autowired
    private TransaccionRepository transaccionRepository;

    public List<Presupuesto> findByUsuario(Usuario usuario) {
        return presupuestoRepository.findByUsuario(usuario);
    }

    
    public Presupuesto createPresupuesto(PresupuestoDTO dto, Usuario usuario) {
        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        if (!categoria.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No autorizado para usar esta categoría");
        }

        BigDecimal gastado = calcularGastoActual(categoria);

        Presupuesto presupuesto = new Presupuesto();
        presupuesto.setUsuario(usuario);
        presupuesto.setCategoria(categoria);
        presupuesto.setMontoLimite(dto.getMontoLimite());
        presupuesto.setGastado(gastado);
        presupuesto.setDisponible(dto.getMontoLimite().subtract(gastado));
        presupuesto.setFecha(dto.getFecha());

        return presupuestoRepository.save(presupuesto);
    }

    
    public Presupuesto updatePresupuesto(Long id, PresupuestoDTO dto, Usuario usuario) {
        Presupuesto presupuesto = presupuestoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Presupuesto no encontrado"));

        if (!presupuesto.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No autorizado para editar este presupuesto");
        }

        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        if (!categoria.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No autorizado para usar esta categoría");
        }

        BigDecimal gastado = calcularGastoActual(categoria);

        presupuesto.setCategoria(categoria);
        presupuesto.setMontoLimite(dto.getMontoLimite());
        presupuesto.setGastado(gastado);
        presupuesto.setDisponible(dto.getMontoLimite().subtract(gastado));
        presupuesto.setFecha(dto.getFecha());

        
        return presupuestoRepository.save(presupuesto);
    }

    
    public void deletePresupuesto(Long id) {
        presupuestoRepository.deleteById(id);
    }

    private BigDecimal calcularGastoActual(Categoria categoria) {
        List<Transaccion> transacciones = transaccionRepository.findByCategoria(categoria);
        return transacciones.stream()
                .filter(t -> "EGRESO".equalsIgnoreCase(t.getTipo()))
                .map(Transaccion::getMonto)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public Map<String, BigDecimal> obtenerDiferenciaPorCategoria(Usuario usuario) {
        List<Presupuesto> presupuestos = presupuestoRepository.findByUsuario(usuario);

        return presupuestos.stream().collect(Collectors.toMap(
                p -> p.getCategoria().getNombre(),
                p -> {
                    BigDecimal gastado = calcularGastoActual(p.getCategoria());
                    BigDecimal diferencia = p.getMontoLimite().subtract(gastado);
                    return diferencia;
                }
        ));
    }
}
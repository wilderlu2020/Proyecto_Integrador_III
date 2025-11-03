package com.api.finance_dashboard_backend.service;

import com.api.finance_dashboard_backend.dto.TransaccionDTO;
import com.api.finance_dashboard_backend.model.*;
import com.api.finance_dashboard_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TransaccionService {

    @Autowired
    private TransaccionRepository transaccionRepository;


    @Autowired
    private CategoriaRepository categoriaRepository;

    
    public List<Transaccion> findByUsuario(Usuario usuario) {
        return transaccionRepository.findByUsuario(usuario);
    }

    public Transaccion createTransaccion(TransaccionDTO dto, Usuario usuario) {
    Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

    if (!categoria.getUsuario().getId().equals(usuario.getId())) {
        throw new RuntimeException("No autorizado para usar esta categoría");
    }


    Transaccion transaccion = new Transaccion();
    transaccion.setUsuario(usuario);
    transaccion.setCategoria(categoria);
    transaccion.setTipo(dto.getTipo());
    transaccion.setMonto(dto.getMonto());
    transaccion.setDescripcion(dto.getDescripcion());
    transaccion.setFecha(dto.getFecha());

    return transaccionRepository.save(transaccion);
}


    public Transaccion updateTransaccion(Long id, TransaccionDTO dto, Usuario usuario) {
    Transaccion transaccion = transaccionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Transacción no encontrada"));

    if (!transaccion.getUsuario().getId().equals(usuario.getId())) {
        throw new RuntimeException("No autorizado para editar esta transacción");
    }

    Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

    
    if (!categoria.getUsuario().getId().equals(usuario.getId())) {
        throw new RuntimeException("No autorizado para usar esta categoría");
    }

    transaccion.setCategoria(categoria);
    transaccion.setTipo(dto.getTipo());
    transaccion.setMonto(dto.getMonto());
    transaccion.setDescripcion(dto.getDescripcion());
    transaccion.setFecha(dto.getFecha());

    return transaccionRepository.save(transaccion);
}


    public void deleteTransaccion(Long id) {
        transaccionRepository.deleteById(id);
    }     

}
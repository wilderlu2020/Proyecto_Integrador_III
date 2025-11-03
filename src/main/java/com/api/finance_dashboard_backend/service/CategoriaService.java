package com.api.finance_dashboard_backend.service;

import com.api.finance_dashboard_backend.dto.CategoriaDTO;
import com.api.finance_dashboard_backend.model.Categoria;
import com.api.finance_dashboard_backend.model.Usuario;
import com.api.finance_dashboard_backend.repository.CategoriaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoriaService {

    @Autowired
    private CategoriaRepository categoriaRepository;

    
    public List<Categoria> findByUsuario(Usuario usuario) {
        return categoriaRepository.findByUsuario(usuario);
    }

    
    public Categoria createCategoria(CategoriaDTO dto, Usuario usuario) {
        
        Categoria categoria = new Categoria();
        categoria.setNombre(dto.getNombre());
        categoria.setTipo(dto.getTipo());
        categoria.setUsuario(usuario);

        return categoriaRepository.save(categoria);
    }


    public void deleteCategoria(Long id) {
        categoriaRepository.deleteById(id);
    }

    
    public Categoria updateCategoria(Long id, CategoriaDTO dto, Usuario usuario) {
        Categoria categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        
        if (!categoria.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No autorizado para editar esta categoría");
        }

        categoria.setNombre(dto.getNombre());
        categoria.setTipo(dto.getTipo());
        return categoriaRepository.save(categoria);
    }
}
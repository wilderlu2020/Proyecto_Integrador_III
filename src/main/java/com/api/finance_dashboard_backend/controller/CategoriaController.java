package com.api.finance_dashboard_backend.controller;

import com.api.finance_dashboard_backend.dto.CategoriaDTO;
import com.api.finance_dashboard_backend.model.Categoria;
import com.api.finance_dashboard_backend.model.Usuario;
import com.api.finance_dashboard_backend.service.CategoriaService;
import com.api.finance_dashboard_backend.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categorias")
@CrossOrigin(origins = "*")
public class CategoriaController {

    @Autowired
    private CategoriaService categoriaService;

    @Autowired
    private UsuarioService usuarioService;

    
    @GetMapping
    public ResponseEntity<List<Categoria>> getCategoriasPorUsuario(@AuthenticationPrincipal UserDetails userDetails) {
        Usuario usuario = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        List<Categoria> categorias = categoriaService.findByUsuario(usuario);
        return ResponseEntity.ok(categorias);
    }

    
    @PostMapping
    public ResponseEntity<Categoria> createCategoria(
            @Valid @RequestBody CategoriaDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());

        Categoria nueva = categoriaService.createCategoria(dto, usuarioActual);
        return ResponseEntity.ok(nueva);
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategoria(@PathVariable Long id) {
        categoriaService.deleteCategoria(id);
        return ResponseEntity.noContent().build();
    }

    
    @PutMapping("/{id}")
    public ResponseEntity<Categoria> updateCategoria(
            @PathVariable Long id,
            @Valid @RequestBody CategoriaDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        Categoria actualizada = categoriaService.updateCategoria(id, dto, usuarioActual);
        return ResponseEntity.ok(actualizada);
    }
}

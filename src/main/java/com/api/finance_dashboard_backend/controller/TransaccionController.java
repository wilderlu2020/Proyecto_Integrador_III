package com.api.finance_dashboard_backend.controller;

import com.api.finance_dashboard_backend.dto.TransaccionDTO;
import com.api.finance_dashboard_backend.model.*;
import com.api.finance_dashboard_backend.service.*;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transacciones")
@CrossOrigin(origins = "*")
public class TransaccionController {

    @Autowired
    private TransaccionService transaccionService;

    @Autowired
    private UsuarioService usuarioService;


    @GetMapping
    public ResponseEntity<List<Transaccion>> getTransaccionesByUsuario(@AuthenticationPrincipal UserDetails userDetails) {
        Usuario usuario = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        List<Transaccion> transaccion = transaccionService.findByUsuario(usuario);
        return ResponseEntity.ok(transaccion);
    }

    @PostMapping
    public ResponseEntity<Transaccion> createTransaccion(
            @RequestBody TransaccionDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());

        Transaccion nueva = transaccionService.createTransaccion(dto, usuarioActual);
        return ResponseEntity.ok(nueva);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaccion(@PathVariable Long id) {
        transaccionService.deleteTransaccion(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Transaccion> updateTransaccion(
            @PathVariable Long id,
            @Valid @RequestBody TransaccionDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        Transaccion actualizada = transaccionService.updateTransaccion(id, dto, usuarioActual);
        return ResponseEntity.ok(actualizada);
    }
    

}

package com.api.finance_dashboard_backend.controller;

import com.api.finance_dashboard_backend.dto.PresupuestoDTO;
import com.api.finance_dashboard_backend.model.*;
import com.api.finance_dashboard_backend.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.List;
import java.util.Map;
import java.math.BigDecimal;

@RestController
@RequestMapping("/api/presupuestos")
@CrossOrigin(origins = "*")
public class PresupuestoController {

    @Autowired
    private PresupuestoService presupuestoService;

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping
    public ResponseEntity<List<Presupuesto>> getPresupuestoByUsuario(@AuthenticationPrincipal UserDetails userDetails) {
        Usuario usuario = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        List<Presupuesto> presupuesto = presupuestoService.findByUsuario(usuario);
        return ResponseEntity.ok(presupuesto);
    }

    @PostMapping
    public ResponseEntity<Presupuesto> createPresupuesto(
            @RequestBody PresupuestoDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());

        Presupuesto nueva = presupuestoService.createPresupuesto(dto, usuarioActual);
        return ResponseEntity.ok(nueva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Presupuesto> updatePresupuesto(
            @PathVariable Long id,
            @RequestBody PresupuestoDTO dto,
            @AuthenticationPrincipal UserDetails userDetails) {

        Usuario usuarioActual = usuarioService.getUsuarioByEmail(userDetails.getUsername());
        Presupuesto actualizada = presupuestoService.updatePresupuesto(id, dto, usuarioActual);
        return ResponseEntity.ok(actualizada);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePresupuesto(@PathVariable Long id) {
        presupuestoService.deletePresupuesto(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/diferencias")
    public ResponseEntity<Map<String, BigDecimal>> obtenerDiferencias(@AuthenticationPrincipal Usuario usuario) {
        Map<String, BigDecimal> diferencias = presupuestoService.obtenerDiferenciaPorCategoria(usuario);
        return ResponseEntity.ok(diferencias);
    }

}


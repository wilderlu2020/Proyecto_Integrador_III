package com.api.finance_dashboard_backend.service;

import com.api.finance_dashboard_backend.dto.LoginRequest;
import com.api.finance_dashboard_backend.dto.RegisterRequest;
import com.api.finance_dashboard_backend.model.Usuario;
import com.api.finance_dashboard_backend.repository.UsuarioRepository;
import com.api.finance_dashboard_backend.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public void register(RegisterRequest request) {
        Optional<Usuario> existing = usuarioRepository.findByEmail(request.getEmail());
        if (existing.isPresent()) {
            throw new RuntimeException("El correo ya está registrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuarioRepository.save(usuario);
    }

    public String login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("El correo no está registrado"));

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            throw new RuntimeException("La contraseña ingresada es incorrecta");
        }

        return jwtTokenProvider.generateToken(usuario.getEmail());
    }
}



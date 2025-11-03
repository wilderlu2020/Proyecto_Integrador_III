package com.api.finance_dashboard_backend.repository;

import com.api.finance_dashboard_backend.model.Categoria;
import com.api.finance_dashboard_backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    // ✅ Consulta personalizada: buscar categorías por usuario
    List<Categoria> findByUsuario(Usuario usuario);
}


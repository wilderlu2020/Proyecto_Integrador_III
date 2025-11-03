package com.api.finance_dashboard_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.api.finance_dashboard_backend.model.*;

import java.util.List;


public interface PresupuestoRepository extends JpaRepository<Presupuesto, Long> {
    List<Presupuesto> findByUsuario(Usuario usuario);
    List<Presupuesto> findByCategoria(Categoria categoria);

    @Query("SELECT p FROM Presupuesto p WHERE p.usuario.id = :usuarioId " +
       "AND EXTRACT(MONTH FROM p.fecha) = :mes " +
       "AND EXTRACT(YEAR FROM p.fecha) = :anio")
    List<Presupuesto> findByUsuarioYMesYAnio(@Param("usuarioId") Long usuarioId,
                                         @Param("mes") int mes,
                                         @Param("anio") int anio);

}

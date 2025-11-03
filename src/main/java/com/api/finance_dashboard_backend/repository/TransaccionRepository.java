package com.api.finance_dashboard_backend.repository;

import com.api.finance_dashboard_backend.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface TransaccionRepository extends JpaRepository<Transaccion, Long> {

    List<Transaccion> findByUsuario(Usuario usuario);
    List<Transaccion> findByCategoria(Categoria categoria);

    @Query("SELECT SUM(t.monto) FROM Transaccion t " +
       "WHERE t.usuario.id = :usuarioId " +
       "AND t.categoria.id = :categoriaId " +
       "AND LOWER(t.tipo) = 'egreso' " +
       "AND EXTRACT(MONTH FROM t.fecha) = :mes " +
       "AND EXTRACT(YEAR FROM t.fecha) = :anio")
    BigDecimal totalGastadoPorCategoriaYMes(@Param("usuarioId") Long usuarioId,
                                        @Param("categoriaId") Long categoriaId,
                                        @Param("mes") int mes,
                                        @Param("anio") int anio);

}

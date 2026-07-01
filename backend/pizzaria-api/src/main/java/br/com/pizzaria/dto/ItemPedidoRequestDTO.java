package br.com.pizzaria.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record ItemPedidoRequestDTO(
		@NotNull Long produtoId,
		@Min(1) Integer quantidade,
		@NotNull BigDecimal precoUnitario
) {}

package br.com.pizzaria.dto;

import java.math.BigDecimal;

public record ItemPedidoResponseDTO(
		Long produtoId,
		Integer quantidade,
		BigDecimal precoUnitario,
		BigDecimal subtotal
) {}

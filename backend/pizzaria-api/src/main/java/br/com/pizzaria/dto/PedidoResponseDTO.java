package br.com.pizzaria.dto;

import java.math.BigDecimal;
import java.util.List;

public record PedidoResponseDTO(
		Long id,
		Long usuarioId,
		String status,
		BigDecimal total,
		List<ItemPedidoResponseDTO> itens
) {}

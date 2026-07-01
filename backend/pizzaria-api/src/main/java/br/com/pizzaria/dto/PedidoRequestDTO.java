package br.com.pizzaria.dto;

import jakarta.validation.constraints.NotNull;
import java.util.List;

public record PedidoRequestDTO(
		@NotNull Long usuarioId,
		List<ItemPedidoRequestDTO> itens
) {}

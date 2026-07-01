package br.com.pizzaria.service;

import br.com.pizzaria.dto.ItemPedidoResponseDTO;
import br.com.pizzaria.dto.PedidoRequestDTO;
import br.com.pizzaria.dto.PedidoResponseDTO;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PedidoService {
	public PedidoResponseDTO criar(PedidoRequestDTO request) {
		List<ItemPedidoResponseDTO> itens = request.itens().stream().map(item -> {
			BigDecimal subtotal = item.precoUnitario().multiply(BigDecimal.valueOf(item.quantidade()));
			return new ItemPedidoResponseDTO(item.produtoId(), item.quantidade(), item.precoUnitario(), subtotal);
		}).toList();

		BigDecimal total = itens.stream().map(ItemPedidoResponseDTO::subtotal).reduce(BigDecimal.ZERO, BigDecimal::add);
		return new PedidoResponseDTO(1L, request.usuarioId(), "ABERTO", total, itens);
	}
}

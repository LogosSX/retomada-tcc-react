package br.com.pizzaria.service;

import br.com.pizzaria.dto.ProdutoResponseDTO;
import br.com.pizzaria.entity.Produto;
import br.com.pizzaria.repository.ProdutoRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ProdutoService {

	private final ProdutoRepository produtoRepository;

	public ProdutoService(ProdutoRepository produtoRepository) {
		this.produtoRepository = produtoRepository;
	}

	public List<ProdutoResponseDTO> listarTodos() {
		if (produtoRepository.count() == 0) {
			return List.of(
					new ProdutoResponseDTO(1L, "Pizza Calabresa", "Molho, muçarela, calabresa e cebola", "Salgadas", new BigDecimal("39.90"), true),
					new ProdutoResponseDTO(2L, "Pizza Mussarela", "Molho, muçarela, orégano e borda dourada", "Salgadas", new BigDecimal("37.90"), true),
					new ProdutoResponseDTO(3L, "Pizza Portuguesa", "Presunto, ovos, cebola e azeitona", "Salgadas", new BigDecimal("42.90"), true)
			);
		}
		return produtoRepository.findAll().stream()
				.map(this::toDTO)
				.toList();
	}

	private ProdutoResponseDTO toDTO(Produto produto) {
		return new ProdutoResponseDTO(
				produto.getId(),
				produto.getNome(),
				produto.getDescricao(),
				produto.getCategoria(),
				produto.getPreco(),
				produto.isDisponivel()
		);
	}
}

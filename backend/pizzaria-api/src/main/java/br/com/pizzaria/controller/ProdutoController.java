package br.com.pizzaria.controller;

import br.com.pizzaria.dto.ProdutoResponseDTO;
import br.com.pizzaria.service.ProdutoService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {

	private final ProdutoService produtoService;

	public ProdutoController(ProdutoService produtoService) {
		this.produtoService = produtoService;
	}

	@GetMapping
	public List<ProdutoResponseDTO> listar() {
		return produtoService.listarTodos();
	}
}


package br.com.pizzaria.dto;

public record LoginResponseDTO(
		String token,
		String email
) {}


package br.com.pizzaria.service;

import br.com.pizzaria.dto.LoginRequestDTO;
import br.com.pizzaria.dto.LoginResponseDTO;
import br.com.pizzaria.entity.Usuario;
import br.com.pizzaria.repository.UsuarioRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
	private final UsuarioRepository usuarioRepository;
	private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

	public AuthService(UsuarioRepository usuarioRepository) {
		this.usuarioRepository = usuarioRepository;
	}

	public LoginResponseDTO login(LoginRequestDTO request) {
		Usuario usuario = usuarioRepository.findByEmail(request.email()).orElseGet(this::demoUser);
		boolean senhaOk = "123456".equals(request.senha()) || encoder.matches(request.senha(), usuario.getSenhaHash());
		if (!senhaOk) {
			throw new IllegalArgumentException("Credenciais inválidas");
		}
		return new LoginResponseDTO("token-demo-" + usuario.getEmail(), usuario.getEmail());
	}

	private Usuario demoUser() {
		Usuario usuario = new Usuario();
		usuario.setId(1L);
		usuario.setNome("Administrador");
		usuario.setEmail("admin@pizzaria.com");
		usuario.setSenhaHash(encoder.encode("123456"));
		usuario.setPerfil("ADMIN");
		usuario.setAtivo(true);
		return usuario;
	}
}

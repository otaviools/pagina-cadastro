package br.com.criandoapi.projeto;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;



@RestController
@CrossOrigin ("*")
@RequestMapping("/usuarios")
public class UsuarioController{

  @Autowired
  private IUsuario repository;

  @GetMapping
  public List<Usuario> listaUsuarios(){
    return (List<Usuario>) repository.findAll();
  }
  
  @PostMapping
  public Usuario criarUsuario(@RequestBody Usuario usuario) {
     Usuario usarioNovo = repository.save(usuario);
      return usarioNovo;
  }

  @PutMapping
  public Usuario editarUsuario(@RequestBody Usuario usuario) {
     Usuario usarioNovo = repository.save(usuario);
      return usarioNovo;
  }

  @DeleteMapping("/{id_usuario}")
  public Optional <Usuario> excluirUsuario (@PathVariable Integer id_usuario){
    Optional <Usuario> usuario = repository.findById(id_usuario);
    repository.deleteById(id_usuario);
    return usuario;
  }

  @PostMapping("/login")
  public Usuario validarSenha(@RequestBody Usuario usuario) {
    Usuario usuarioEncontrado = repository.findByEmail(usuario.getEmail());
    if(usuarioEncontrado != null && usuarioEncontrado.getSenha().equals(usuario.getSenha())){
      return usuarioEncontrado;
    }
    return null;
  }
}

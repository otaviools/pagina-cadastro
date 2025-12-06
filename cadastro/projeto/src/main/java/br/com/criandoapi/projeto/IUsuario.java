package br.com.criandoapi.projeto;
import org.springframework.data.repository.CrudRepository;

public interface IUsuario extends CrudRepository<Usuario, Integer>{
  public Usuario findByEmail(String email);
}

package com.apprendreacoder.service.Impl;

import com.apprendreacoder.model.Utilisateur;
import com.apprendreacoder.repository.UtilisateurRepository;
import com.apprendreacoder.service.UtilisateurService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UtilisateurServiceImpl implements UtilisateurService {
    private final UtilisateurRepository repo;
    private final PasswordEncoder passwordEncoder;

    public UtilisateurServiceImpl(UtilisateurRepository repo, PasswordEncoder passwordEncoder) {
        this.repo = repo;
        this.passwordEncoder = passwordEncoder;
    }
    @Override
    public List<Utilisateur> findAll() {
        return repo.findAll();
    }

    @Override
    public Optional<Utilisateur> findById(Long id) {
        return repo.findById(id);
    }

    @Override
    public Utilisateur create(Utilisateur utilisateur) {
        if (repo.existsByEmail(utilisateur.getEmail())) {
            throw new IllegalArgumentException("Email déjà utilisé");
        }
        utilisateur.setMotDePasse(passwordEncoder.encode(utilisateur.getMotDePasse()));
        return repo.save(utilisateur);
    }
}

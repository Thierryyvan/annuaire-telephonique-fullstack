package com.apprendreacoder.dto;

import com.apprendreacoder.model.Utilisateur;

public record UtilisateurResponseDTO(
        Long id,
        String nom,
        String prenom,
        String email
) {
    public static UtilisateurResponseDTO from(Utilisateur utilisateur) {
        return new UtilisateurResponseDTO(
                utilisateur.getId(),
                utilisateur.getNom(),
                utilisateur.getPrenom(),
                utilisateur.getEmail()
        );
    }
}

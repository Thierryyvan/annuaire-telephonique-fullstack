package com.apprendreacoder.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ContactDTO {
    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 100, message = "Le nom ne doit pas dépasser 100 caractères")
    public String nom;

    @NotBlank(message = "Le prénom est obligatoire")
    @Size(max = 100, message = "Le prénom ne doit pas dépasser 100 caractères")
    public String prenom;

    @NotBlank(message = "Le téléphone est obligatoire")
    @Size(max = 20, message = "Le téléphone ne doit pas dépasser 20 caractères")
    public String telephone;

    @NotBlank(message = "L'adresse email est obligatoire")
    @Email(message = "L'adresse email n'est pas valide")
    @Size(max = 150, message = "L'adresse email ne doit pas dépasser 150 caractères")
    public String email;

    @Size(max = 100, message = "La direction ne doit pas dépasser 100 caractères")
    public String direction;

    @NotBlank(message = "L'intitulé du poste est obligatoire")
    @Size(max = 100, message = "L'intitulé du poste ne doit pas dépasser 100 caractères")
    public String intitulePoste;

    @Size(max = 50, message = "Le bureau ne doit pas dépasser 50 caractères")
    public String bureau;

    public Long utilisateurId;
}

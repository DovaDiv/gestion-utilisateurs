
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

import {
  supprimerUtilisateur,
  modifierUtilisateur
} from "../features/utilisateurs/utilisateursSlice";

export default function ListeUtilisateurs() {
  const dispatch = useDispatch();

  const [utilisateurEnEdition, setUtilisateurEnEdition] = useState(null);
  const [nouveauNom, setNouveauNom] = useState("");
  const [nouveauEmail, setNouveauEmail] = useState("");

  const utilisateurs = useSelector(
    (state) => state.utilisateurs.utilisateurs
  );

  const chargement = useSelector(
    (state) => state.utilisateurs.chargement
  );

  const erreur = useSelector(
    (state) => state.utilisateurs.erreur
  );

  function commencerModification(utilisateur) {
    setUtilisateurEnEdition(utilisateur.id);
    setNouveauNom(utilisateur.name);
    setNouveauEmail(utilisateur.email);
  }

  function enregistrerModification(utilisateur) {
    dispatch(
      modifierUtilisateur({
        ...utilisateur,
        name: nouveauNom,
        email: nouveauEmail
      })
    );

    setUtilisateurEnEdition(null);
    setNouveauNom("");
    setNouveauEmail("");
  }

  if (chargement) {
    return <p>Chargement...</p>;
  }

  if (erreur) {
    return <p>Erreur : {erreur}</p>;
  }

  return (
    <div className="liste-container">
      <h2>Liste des utilisateurs</h2>

      <div className="utilisateurs-grid">
        {utilisateurs.map((utilisateur) => (
          <div className="utilisateur-card" key={utilisateur.id}>
            {utilisateurEnEdition === utilisateur.id ? (
              <div className="edition-form">
                <input
                  type="text"
                  placeholder="Nom"
                  value={nouveauNom}
                  onChange={(e) => setNouveauNom(e.target.value)}
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={nouveauEmail}
                  onChange={(e) => setNouveauEmail(e.target.value)}
                />

                <button onClick={() => enregistrerModification(utilisateur)}>
                  Enregistrer
                </button>
              </div>
            ) : (
              <>
                <p className="utilisateur-nom">{utilisateur.name}</p>
                <p className="utilisateur-email">{utilisateur.email}</p>

                <div className="utilisateur-actions">
                  <button
                    className="btn-modifier"
                    onClick={() => commencerModification(utilisateur)}
                  >
                    Modifier
                  </button>

                  <button
                    className="btn-supprimer"
                    onClick={() => dispatch(supprimerUtilisateur(utilisateur.id))}
                  >
                    Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


import { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterUtilisateur } from "../features/utilisateurs/utilisateursSlice";

export default function FormulaireUtilisateur() {

  const dispatch = useDispatch();

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const nouvelUtilisateur = {
      name: nom,
      email: email
    };

    dispatch(ajouterUtilisateur(nouvelUtilisateur));

    setNom("");
    setEmail("");
  }

    return (
    <form className="formulaire-utilisateur" onSubmit={handleSubmit}>
        <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        />

        <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Ajouter</button>
    </form>
    );

}

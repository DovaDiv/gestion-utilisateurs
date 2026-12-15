import { useEffect } from "react";
import { useDispatch } from "react-redux";
import "./App.css";

import { chargerUtilisateurs } from "./features/utilisateurs/utilisateursSlice";
import ListeUtilisateurs from "./components/ListeUtilisateurs";
import FormulaireUtilisateur from "./components/FormulaireUtilisateur";

export default function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(chargerUtilisateurs());
  }, [dispatch]);

  return (
    <div className="App">
      <h1>Gestion des utilisateurs</h1>
      <FormulaireUtilisateur />
      <ListeUtilisateurs />
    </div>
  );
}

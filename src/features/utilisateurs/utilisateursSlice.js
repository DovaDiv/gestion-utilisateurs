
import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET : recuperer les utilisateurs
export const chargerUtilisateurs = createAsyncThunk(
  "utilisateurs/charger",
  async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Erreur de chargement");
    }

    return await response.json();
  }
);

// POST : ajouter un utilisateur
export const ajouterUtilisateur = createAsyncThunk(
  "utilisateurs/ajouter",
  async (nouvelUtilisateur) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nouvelUtilisateur)
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout");
    }

    return await response.json();
  }
);

// DELETE : supprimer un utilisateur
export const supprimerUtilisateur = createAsyncThunk(
  "utilisateurs/supprimer",
  async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la suppression");
    }

    return id;
  }
);

// PUT : modifier un utilisateur
export const modifierUtilisateur = createAsyncThunk(
  "utilisateurs/modifier",
  async (utilisateurModifie) => {

    // Utilisateur ajouté avec POST : modification locale
    if (utilisateurModifie.id > 10) {
      return utilisateurModifie;
    }

    // Utilisateur existant : modification avec PUT
    const response = await fetch(
      `${API_URL}/${utilisateurModifie.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(utilisateurModifie)
      }
    );

    if (!response.ok) {
      throw new Error("Erreur lors de la modification");
    }

    return await response.json();
  }
);

// Etat initial
const initialState = {
  utilisateurs: [],
  chargement: false,
  erreur: null
};

// Slice
const utilisateursSlice = createSlice({
  name: "utilisateurs",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET
      .addCase(chargerUtilisateurs.pending, (state) => {
        state.chargement = true;
        state.erreur = null;
      })

      .addCase(chargerUtilisateurs.fulfilled, (state, action) => {
        state.chargement = false;
        state.utilisateurs = action.payload;
      })

      .addCase(chargerUtilisateurs.rejected, (state, action) => {
        state.chargement = false;
        state.erreur = action.error.message;
      })

      // POST
      .addCase(ajouterUtilisateur.pending, (state) => {
        state.chargement = true;
        state.erreur = null;
      })

      .addCase(ajouterUtilisateur.fulfilled, (state, action) => {
        state.chargement = false;
        state.utilisateurs.push(action.payload);
      })

      .addCase(ajouterUtilisateur.rejected, (state, action) => {
        state.chargement = false;
        state.erreur = action.error.message;
      })

      // DELETE
      .addCase(supprimerUtilisateur.pending, (state) => {
        state.chargement = true;
        state.erreur = null;
      })

      .addCase(supprimerUtilisateur.fulfilled, (state, action) => {
        state.chargement = false;

        state.utilisateurs = state.utilisateurs.filter(
          (utilisateur) => utilisateur.id !== action.payload
        );
      })

      .addCase(supprimerUtilisateur.rejected, (state, action) => {
        state.chargement = false;
        state.erreur = action.error.message;
      })

      // PUT
      .addCase(modifierUtilisateur.pending, (state) => {
        state.chargement = true;
        state.erreur = null;
      })

      .addCase(modifierUtilisateur.fulfilled, (state, action) => {
        state.chargement = false;

        const index = state.utilisateurs.findIndex(
          (utilisateur) => utilisateur.id === action.payload.id
        );

        if (index !== -1) {
          state.utilisateurs[index] = action.payload;
        }
      })

      .addCase(modifierUtilisateur.rejected, (state, action) => {
        state.chargement = false;
        state.erreur = action.error.message;
      });
  }
});

export default utilisateursSlice.reducer;

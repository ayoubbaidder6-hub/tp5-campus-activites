export type Activite = {
  id: string;
  titre: string;
  categorie: 'atelier' | 'conference' | 'visite' | 'forum';
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', lieu: 'Salle informatique',
    description: 'Créer une première application avec Expo.', capacite: 12, inscrits: 9 },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', lieu: 'Bâtiment B',
    description: 'Découvrir les commandes de base de Git.', capacite: 18, inscrits: 18 },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', lieu: 'Amphithéâtre',
    description: "Présentation de l'intelligence artificielle.", capacite: 60, inscrits: 45 },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', lieu: 'Laboratoire',
    description: 'Découvrir les équipements du laboratoire.', capacite: 15, inscrits: 12 },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', lieu: 'Bâtiment A',
    description: 'Concevoir des interfaces mobiles simples.', capacite: 20, inscrits: 11 },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', lieu: 'Hall principal',
    description: 'Rencontrer des entreprises pour un stage.', capacite: 80, inscrits: 70 },
];

export function placesRestantes(activite: Activite) {
  return activite.capacite - activite.inscrits;
}

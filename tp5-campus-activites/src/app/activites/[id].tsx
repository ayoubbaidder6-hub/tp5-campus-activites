import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const activite = activites.find((a) => a.id === id);

  function revenir() {
    if (router.canGoBack()) router.back();
    else router.replace('/activites');
  }

  if (!activite) {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Text style={styles.texte}>Identifiant non reconnu : {id}</Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour</Text>
        </Pressable>
      </ScrollView>
    );
  }

  const restantes = placesRestantes(activite);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.texte}>Lieu : {activite.lieu}</Text>
      <Text style={styles.texte}>{activite.description}</Text>
      <Text style={styles.texte}>Capacité : {activite.capacite}</Text>
      <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.texte}>Places restantes : {restantes}</Text>
      <Text style={styles.statut}>{restantes === 0 ? 'Complet' : 'Disponible'}</Text>
      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, padding: 24, gap: 14, backgroundColor: '#fff' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  statut: { fontSize: 17, fontWeight: 'bold', color: '#003796' },
  bouton: { backgroundColor: '#003796', padding: 14, borderRadius: 10 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});

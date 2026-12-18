import { Link } from 'expo-router';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter((a) => placesRestantes(a) === 0).length;
  const places = activites.reduce((somme, a) => somme + placesRestantes(a), 0);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.texte}>Activités : {total}</Text>
      <Text style={styles.texte}>Complètes : {completes}</Text>
      <Text style={styles.texte}>Avec des places : {total - completes}</Text>
      <Text style={styles.texte}>Places restantes : {places}</Text>

      <Link href={{ pathname: '/activites', params: { categorie: '', disponibles: '' } }} asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link href={{ pathname: '/activites', params: { categorie: 'atelier', disponibles: '1' } }} asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, padding: 24, justifyContent: 'center', gap: 14 },
  titre: { fontSize: 26, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 17, color: '#4C5360' },
  bouton: { backgroundColor: '#003796', padding: 15, borderRadius: 12 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});

import { Link } from 'expo-router';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Activite, placesRestantes } from '../data/activites';

export function CarteActivite({ activite }: { activite: Activite }) {
  const restantes = placesRestantes(activite);

  return (
    <Link href={{ pathname: '/activites/[id]', params: { id: activite.id } }} asChild>
      <Pressable style={styles.carte}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
        <Text style={styles.statut}>
          {restantes === 0 ? 'Complet' : `${restantes} places restantes`}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: { backgroundColor: '#F2F7FD', padding: 16, marginBottom: 12,
    borderRadius: 12, borderWidth: 1, borderColor: '#BED1EB' },
  titre: { fontSize: 18, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 15, color: '#4C5360', marginTop: 5 },
  statut: { fontSize: 14, fontWeight: 'bold', color: '#003796', marginTop: 8 },
});

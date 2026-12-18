import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, View, Text, Pressable, StyleSheet } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';

export default function ListeActivites() {
  const { categorie, disponibles } =
    useLocalSearchParams<{ categorie?: string; disponibles?: string }>();
  const router = useRouter();

  const liste = activites.filter((a) => {
    if (categorie && a.categorie !== categorie) return false;
    if (disponibles === '1' && placesRestantes(a) === 0) return false;
    return true;
  });

  return (
    <View style={styles.page}>
      <Text style={styles.compte}>{liste.length} activité(s)</Text>
      <Pressable onPress={() => router.setParams({ categorie: '', disponibles: '' })}>
        <Text style={styles.lien}>Tout afficher</Text>
      </Pressable>
      <FlatList
        data={liste}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
        ListEmptyComponent={<Text>Aucune activité pour ces critères.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#fff' },
  compte: { fontSize: 20, fontWeight: 'bold', color: '#00235C' },
  lien: { color: '#003796', fontWeight: 'bold', marginVertical: 12 },
});

import { Stack, useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

const countries = [
  {
    id: "1",
    name: "Argentina",
    capital: "Buenos Aires",
    continent: "South America",
    flag: "https://flagcdn.com/w320/ar.png",
  },
  {
    id: "2",
    name: "Japan",
    capital: "Tokyo",
    continent: "Asia",
    flag: "https://flagcdn.com/w320/jp.png",
  },
  {
    id: "3",
    name: "France",
    capital: "Paris",
    continent: "Europe",
    flag: "https://flagcdn.com/w320/fr.png",
  },
  {
    id: "4",
    name: "Indonesia",
    capital: "Jakarta",
    continent: "Asia",
    flag: "https://flagcdn.com/w320/id.png",
  },
  {
    id: "5",
    name: "Canada",
    capital: "Ottawa",
    continent: "North America",
    flag: "https://flagcdn.com/w320/ca.png",
  },
  {
    id: "6",
    name: "Australia",
    capital: "Canberra",
    continent: "Oceania",
    flag: "https://flagcdn.com/w320/au.png",
  },
  {
    id: "7",
    name: "Brazil",
    capital: "Brasília",
    continent: "South America",
    flag: "https://flagcdn.com/w320/br.png",
  },
  {
    id: "8",
    name: "Germany",
    capital: "Berlin",
    continent: "Europe",
    flag: "https://flagcdn.com/w320/de.png",
  },
  {
    id: "9",
    name: "South Africa",
    capital: "Pretoria",
    continent: "Africa",
    flag: "https://flagcdn.com/w320/za.png",
  },
  {
    id: "10",
    name: "India",
    capital: "New Delhi",
    continent: "Asia",
    flag: "https://flagcdn.com/w320/in.png",
  },
];

export default function ContinentDetailScreen() {
  const { continent } = useLocalSearchParams();

  // filter negara sesuai continent
  const filtered = countries.filter((c) => c.continent === continent);

  return (
    <>
      <Stack.Screen
        options={{ title: `${continent} Countries`, headerShown: true }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.flag }} style={styles.flag} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>
              ID: <Text style={styles.bold}>{item.id}</Text>
            </Text>
            <Text style={styles.detail}>
              Capital: <Text style={styles.bold}>{item.capital}</Text>
            </Text>
            <Text style={styles.detail}>
              Continent: <Text style={styles.bold}>{item.continent}</Text>
            </Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f8fafc",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  flag: { width: 120, height: 80, marginBottom: 16, borderRadius: 6 },
  name: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  detail: { fontSize: 16, marginBottom: 4 },
  bold: { fontWeight: "bold" },
});

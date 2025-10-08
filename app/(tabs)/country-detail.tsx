import { Stack, useLocalSearchParams } from "expo-router";
import { Image, Text, View, StyleSheet } from "react-native";

export default function CountryDetailScreen() {
  const { id, name, capital, continent, flag }: any = useLocalSearchParams();

  return (
    <>
      <Stack.Screen options={{ title: "Detail Country", headerShown: true }} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Image
            source={{ uri: flag }}
            style={styles.flag}
            resizeMode="contain"
          />
          <Text style={styles.countryName}>{name}</Text>
          <Text style={styles.info}>
            ID: <Text style={styles.value}>{id}</Text>
          </Text>
          <Text style={styles.info}>
            Capital: <Text style={styles.value}>{capital}</Text>
          </Text>
          <Text style={styles.info}>
            Continent: <Text style={styles.value}>{continent}</Text>
          </Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4, // untuk Android
  },
  flag: {
    width: 200,
    height: 120,
    borderRadius: 8,
    marginBottom: 16,
  },
  countryName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    color: "#555",
    marginBottom: 6,
  },
  value: {
    fontWeight: "600",
    color: "#222",
  },
});

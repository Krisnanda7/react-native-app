import React, { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  SectionList,
} from "react-native";

export default function ExploreScreen() {
  const countries = [
    {
      id: "1",
      name: "Argentina",
      capital: "Buenos Aires",
      continent: "South America",
      flag: " https://flagcdn.com/w320/ar.png",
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

  // state untuk search text
  const [searchText, setSearchText] = useState("");
  const [toggle, setToggle] = useState("list");

  // router
  const router = useRouter();

  // filter data sesuai search
  const filteredCountries = countries.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.capital.toLowerCase().includes(searchText.toLowerCase())
  );

  // group data by continent
  const groupedCountries = filteredCountries.reduce((acc: any[], item: any) => {
    const continent = item.continent;
    const existingGroup = acc.find((g: any) => g.continent === continent);

    if (existingGroup) {
      existingGroup.data.push(item);
    } else {
      acc.push({
        continent,
        data: [item],
      });
    }
    return acc;
  }, []);

  // Render item tiap baris
  const renderItem = ({
    item,
  }: {
    item: {
      id: string;
      name: string;
      capital: string;
      continent: string;
      flag: string;
    };
  }) => (
    <TouchableOpacity
      onPress={() => {
        router.push({
          pathname: "/country-detail",
          params: {
            id: item.id,
            name: item.name,
            capital: item.capital,
            continent: item.continent,
            flag: item.flag,
          },
        });
      }}
      style={styles.card}
    >
      <Image source={{ uri: item.flag }} style={styles.flag} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.desc}>Ibukota: {item.capital}</Text>
        <Text style={styles.desc}>Benua: {item.continent}</Text>
      </View>
    </TouchableOpacity>
  );

  // Render header tiap section (benua) ketika di klik by continent akan masuk ke detail benua
  const renderSectionHeader = ({ section }: { section: any }) => (
    <TouchableOpacity
      onPress={() => {
        router.push({
          pathname: "/continent-detail",
          params: { continent: section.continent },
        });
      }}
    >
      <Text style={styles.sectionHeader}>{section.continent}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Explore Countries</Text>

      {/* Toggle Button */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setToggle("list")}
        >
          <Text>By List</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setToggle("continent")}
        >
          <Text>By Continent</Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari negara..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {toggle === "list" && (
        <FlatList
          data={filteredCountries}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={{ textAlign: "center", marginTop: 20 }}>
              Tidak ada hasil ditemukan
            </Text>
          }
        />
      )}

      {toggle === "continent" && (
        <SectionList
          sections={groupedCountries}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item) => item.id}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  flag: {
    width: 50,
    height: 30,
    marginRight: 12,
    borderRadius: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  desc: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    backgroundColor: "#eee",
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginTop: 16,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  toggleButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#007bff",
    borderRadius: 8,
    marginHorizontal: 5,
  },
});

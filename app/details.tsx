import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { colorByType } from "./index";

export default function Details() {
  const params = useLocalSearchParams();
  const { name, image, imageBack, type } = params;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colorByType[type] + 50 || "#fff" },
      ]}
    >
      <Text style={styles.title}>{name}</Text>

      <View style={styles.images}>
         {/* @ts-ignore  */}
        <Image source={{ uri: image }} style={styles.image} />
        <Image source={{ uri: imageBack }} style={styles.image} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
    borderRadius: 40
  },
  title: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 24,
  },
  images: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  image: {
    width: 120,
    height: 120,
  },
});

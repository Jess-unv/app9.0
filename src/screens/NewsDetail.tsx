import * as React from "react";
import { View, Text, Image, ScrollView, StyleSheet, Linking, TouchableOpacity } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useTheme } from "../context/ThemeContext";

type NewsDetailRouteProp = RouteProp<RootStackParamList, "NewsDetail">;

export default function NewsDetail({ route }: { route: NewsDetailRouteProp }) {
  const { article } = route.params;
  const { colors, fontSize } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {article.urlToImage && <Image source={{ uri: article.urlToImage }} style={styles.image} />}
      
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize + 4 }]}>
        {article.title}
      </Text>
      
      <Text style={[styles.content, { color: colors.text, fontSize }]}>
        {article.content || article.description || "No hay más detalles disponibles."}
      </Text>
      
      {article.url && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.accent }]}
          onPress={() => Linking.openURL(article.url)}
        >
          <Text style={[styles.buttonText, { fontSize }]}>Leer más</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 15 },
  title: { fontWeight: "bold", marginVertical: 10 },
  content: { marginBottom: 20, lineHeight: 22 },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

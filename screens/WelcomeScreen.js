import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function WelcomeScreen({ navigation }) {
  return (
    <LinearGradient colors={["#6ea8fe", "#a29bfe"]} style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/1163/1163661.png",
          }}
          style={styles.image}
        />
        <Text style={styles.title}>Weather Forecasts</Text>
        <Text style={styles.subtitle}>
          Узнай погоду в любом городе мира прямо сейчас!
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { alignItems: "center", paddingHorizontal: 30 },
  image: { width: 180, height: 180, marginBottom: 30 },
  title: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#ffd43b",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  buttonText: { fontSize: 18, fontWeight: "bold", color: "#333" },
});

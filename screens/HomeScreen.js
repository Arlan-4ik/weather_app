import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [dailyChange, setDailyChange] = useState(null);
  const API_KEY = "e3ebaec777ff9b7e58f4b773cf97fd03"; // вставь сюда свой API ключ

  const getWeather = async () => {
    if (!city.trim()) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
      );
      const data = await response.json();

      if (data.cod === "200") {
        setWeather(data);

        // анализ погоды за сегодняшний день
        const today = new Date().getDate();
        const todayData = data.list.filter(
          (item) => new Date(item.dt_txt).getDate() === today
        );
        if (todayData.length > 1) {
          const morning = todayData[0];
          const evening = todayData[todayData.length - 1];

          const changeText =
            morning.main.temp < evening.main.temp
              ? "К вечеру станет теплее 🌤️"
              : morning.main.temp > evening.main.temp
              ? "К вечеру похолодает 🌧️"
              : "Температура останется стабильной ☁️";

          setDailyChange({
            morning: morning.main.temp.toFixed(1),
            evening: evening.main.temp.toFixed(1),
            text: changeText,
          });
        }
      } else {
        setWeather(null);
      }

      Keyboard.dismiss();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Погода</Text>

        <TextInput
          style={styles.input}
          placeholder="Введите город..."
          value={city}
          onChangeText={setCity}
          onSubmitEditing={getWeather}
        />

        <TouchableOpacity style={styles.button} onPress={getWeather}>
          <Text style={styles.buttonText}>Показать</Text>
        </TouchableOpacity>

        {weather && (
          <View style={styles.card}>
            <Text style={styles.city}>{weather.city.name}</Text>
            <Text style={styles.temp}>
              {weather.list[0].main.temp.toFixed(1)}°C
            </Text>
            <Text style={styles.desc}>
              {weather.list[0].weather[0].description}
            </Text>

            {dailyChange && (
              <View style={styles.changeBox}>
                <Text style={styles.changeText}>
                  🌅 Утром: {dailyChange.morning}°C
                </Text>
                <Text style={styles.changeText}>
                  🌇 Вечером: {dailyChange.evening}°C
                </Text>
                <Text style={styles.changeSummary}>{dailyChange.text}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E6EEFF",
    paddingVertical: 40,
  },
  title: { fontSize: 28, fontWeight: "700", color: "#334" },
  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    padding: 10,
    marginTop: 20,
    backgroundColor: "white",
  },
  button: {
    backgroundColor: "#5C6EF8",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
  card: {
    marginTop: 30,
    backgroundColor: "white",
    borderRadius: 25,
    padding: 25,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  city: { fontSize: 22, fontWeight: "600" },
  temp: { fontSize: 48, fontWeight: "bold", color: "#5C6EF8" },
  desc: { fontSize: 18, textTransform: "capitalize", marginBottom: 10 },
  changeBox: {
    marginTop: 10,
    backgroundColor: "#F0F3FF",
    borderRadius: 15,
    padding: 10,
    width: "100%",
  },
  changeText: { fontSize: 16, textAlign: "center" },
  changeSummary: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 5,
    fontWeight: "600",
  },
});

import { useTheme } from '@react-navigation/native';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';

interface WeatherData {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
  };
}

const getWeatherEmoji = (weatherCode: number) => {
  // Weather code mapping based on WMO Weather interpretation codes
  if (weatherCode === 0) return '☀️';  // Clear sky
  if (weatherCode <= 3) return '🌤️';  // Partly cloudy
  if (weatherCode <= 48) return '🌫️'; // Fog
  if (weatherCode <= 55) return '🌧️'; // Drizzle
  if (weatherCode <= 65) return '🌧️'; // Rain
  if (weatherCode <= 67) return '🌨️'; // Freezing rain
  if (weatherCode <= 77) return '❄️';  // Snow fall
  if (weatherCode <= 82) return '🌧️'; // Rain showers
  if (weatherCode <= 86) return '❄️';  // Snow showers
  if (weatherCode <= 99) return '⛈️';  // Thunderstorm
  return '🌤️';
};

export default function WeatherApp() {
  const [city, setCity] = useState('Hanoi');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { colors } = useTheme();

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Vui lòng nhập tên thành phố');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('Không tìm thấy thành phố');
      }

      const { latitude, longitude } = geoData.results[0];

      // Then, get the weather data
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`
      );
      
      if (!weatherResponse.ok) {
        throw new Error('Không thể lấy dữ liệu thời tiết');
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText 
        style={[styles.title, { fontFamily: Fonts.rounded }]}
        type="title"
      >
        Dự báo thời tiết
      </ThemedText>
      
      <ThemedView style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { 
            borderColor: colors.border, 
            color: colors.text,
            backgroundColor: colors.card
          }]}
          value={city}
          onChangeText={setCity}
          placeholder="Nhập tên thành phố..."
          placeholderTextColor={colors.text + '80'}
          onSubmitEditing={fetchWeather}
        />
        <TouchableOpacity 
          style={[styles.button, { 
            backgroundColor: colors.primary,
            opacity: loading ? 0.7 : 1
          }]}
          onPress={fetchWeather}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.buttonText}>Xem thời tiết</ThemedText>
          )}
        </TouchableOpacity>
      </ThemedView>

      {error && (
        <ThemedView style={styles.weatherContainer}>
          <ThemedText style={[styles.errorText, { color: colors.notification }]}>
            {error}
          </ThemedText>
        </ThemedView>
      )}

      {weather && !error && (
        <ThemedView style={[
          styles.weatherContainer, 
          { backgroundColor: colors.card }
        ]}>
          <ThemedText style={[styles.cityName, { color: colors.text }]}>
            {city}
          </ThemedText>
          <ThemedText style={styles.weatherEmoji}>
            {getWeatherEmoji(weather.current.weather_code)}
          </ThemedText>
          <ThemedView style={styles.temperatureContainer}>
            <ThemedText style={[styles.temperature, { color: colors.text }]}>
              {Math.round(weather.current.temperature_2m)}°C
            </ThemedText>
          </ThemedView>
          <ThemedText style={[styles.details, { color: colors.text }]}>
            Tốc độ gió: {weather.current.wind_speed_10m} {weather.current_units.wind_speed_10m}
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  weatherContainer: {
    alignItems: 'center',
    padding: 25,
    borderRadius: 12,
    marginTop: 20,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  weatherEmoji: {
    fontSize: 80,
    width: '100%',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 0,
    lineHeight: 90,
  },
  temperatureContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 15,
  },
  temperature: {
    fontSize: 56,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
    textAlignVertical: 'center',
    lineHeight: 70,
  },
  details: {
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
  errorText: {
    color: '#ff4444',
    textAlign: 'center',
  },
});

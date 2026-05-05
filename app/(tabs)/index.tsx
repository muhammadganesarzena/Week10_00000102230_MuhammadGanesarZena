import * as Location from "expo-location";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, {
  MapPressEvent,
  Marker,
  Region,
  UrlTile,
} from "react-native-maps";

type Coordinate = {
  latitude: number;
  longitude: number;
};

export default function HomeScreen() {
  const [userLocation, setUserLocation] = useState<Coordinate | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // ======================
  // GET GPS LOCATION
  // ======================
  const fetchLocation = async () => {
    setIsLoading(true);

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission denied!");
      setIsLoading(false);
      return;
    }

    const current = await Location.getCurrentPositionAsync({});

    setUserLocation({
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
    });

    setIsLoading(false);
  };

  // ======================
  // TAP MAP
  // ======================
  const handleTapMap = (event: MapPressEvent) => {
    setUserLocation(event.nativeEvent.coordinate);
  };

  const mapRegion: Region | undefined = userLocation
    ? {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : undefined;

  return (
    <View style={styles.wrapper}>
      {!userLocation ? (
        <View style={styles.startContainer}>
          <Text style={styles.title}> Geo Tracker zena</Text>

          {isLoading ? (
            <ActivityIndicator size="large" />
          ) : (
            <Pressable style={styles.startButton} onPress={fetchLocation}>
              <Text style={styles.startText}>Activate Location</Text>
            </Pressable>
          )}
        </View>
      ) : (
        <>
          <MapView
            style={styles.map}
            initialRegion={mapRegion}
            onPress={handleTapMap}
          >
            <UrlTile
              urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              maximumZ={19}
            />

            <Marker
              draggable
              coordinate={userLocation}
              title="Your Marker"
              description="Drag or tap map"
              onDragEnd={(e) => setUserLocation(e.nativeEvent.coordinate)}
            />
          </MapView>

          {/* Floating Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Current Position</Text>

            <Text style={styles.coordinate}>
              Lat : {userLocation.latitude.toFixed(6)}
            </Text>

            <Text style={styles.coordinate}>
              Lng : {userLocation.longitude.toFixed(6)}
            </Text>

            <Pressable style={styles.resetBtn} onPress={fetchLocation}>
              <Text style={styles.resetText}>Recenter GPS</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  startContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
  },

  startButton: {
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
  },

  startText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  map: {
    flex: 1,
  },

  card: {
    position: "absolute",
    bottom: 25,
    left: 20,
    right: 20,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    elevation: 8,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  coordinate: {
    fontSize: 15,
    marginBottom: 5,
  },

  resetBtn: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  resetText: {
    color: "white",
    fontWeight: "600",
  },
});

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useBoards } from "./context/BoardContext";
import { Plus } from "lucide-react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BoardDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getBoardById, addImagesToBoard } = useBoards();

  const board = getBoardById(id as string);
  const [images, setImages] = useState<string[]>(board?.images || []);

  useEffect(() => {
    if (board?.images) setImages(board.images);
  }, [board]);

  const handleAddImages = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsMultipleSelection: true,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (result.canceled) {
        Alert.alert("No images selected");
        return;
      }

      const newUris = result.assets.map((a) => a.uri);

      // update local state instantly
      setImages((prev) => [...prev, ...newUris]);

      // update global board context
      await addImagesToBoard(id as string, newUris);
    } catch (err) {
      console.error("Error picking images:", err);
      Alert.alert("Error", "Something went wrong while adding images.");
    }
  };

  if (!board) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Board not found 😢</Text>
      </View>
    );
  }
const { top, bottom } = useSafeAreaInsets();

  return (
    <View  style={{ paddingTop: top, paddingBottom: bottom, flex: 1,
    backgroundColor: "#0B0B0B" }}>
      <Text style={styles.title}>{board.title}</Text>

      <FlatList
        data={images}
        numColumns={2}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No images yet. Add some!</Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <TouchableOpacity style={styles.fab} onPress={handleAddImages}>
        <Plus color="#fff" size={24} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  image: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 12,
    margin: "1%",
  },
  fab: {
    position: "absolute",
    bottom: 38,
    right: 30,
    backgroundColor: "#7B61FF",
    borderRadius: 30,
    padding: 16,
    elevation: 4,
  },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyText: { color: "#777", textAlign: "center", marginTop: 20 },
  errorText: { color: "#fff", fontSize: 16 },
});

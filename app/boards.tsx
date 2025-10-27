import React, { useState } from "react";
import { 
  Text, View, Pressable, Modal, TextInput, Alert, FlatList, StyleSheet, KeyboardAvoidingView, Platform 
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { useRouter } from "expo-router";
import NoteIcon from "../components/note-icon";
import { useBoards } from "./context/BoardContext";

export default function Boards() {
  const { boards, addBoard } = useBoards();
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const { top, bottom } = useSafeAreaInsets();
  const router = useRouter();

  const handleAddNewBoard = () => {
    if (!title.trim()) {
      Alert.alert("Error", "Please enter a board name.");
      return;
    }
    addBoard(title);
    setTitle("");
    setModalVisible(false);
  };

  const renderEmptyListComponent = () => (
    <View className="flex-1 justify-center items-center mt-20">
      <Text style={{ fontFamily: "jura" }} className="text-white/50 text-lg">
        No boards yet.
      </Text>
      <Text style={{ fontFamily: "jura" }} className="text-white/50 text-lg">
        Tap the + button to add one!
      </Text>
    </View>
  );

  return (
    <LinearGradient  
      colors={["#9715FA", "#3F2963", "#1E2028"]}
      style={[styles.container, { paddingTop: top, paddingBottom: bottom }]}
    >
      <Text style={{ fontFamily: "jura" }} className="text-white text-4xl p-4">
        Boards
      </Text>
      
      <Pressable
        onPress={() => setModalVisible(true)}
        className="w-20 h-20 flex justify-center items-center z-10 absolute bottom-28 right-10 bg-[#3F2963] active:bg-[#9715FA] rounded-md"
      >
        <FontAwesome6 name="add" size={20} color="white" />
      </Pressable>

      <FlatList
        data={boards}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/${item.id}`)} // ✅ expo-router nav
            className="w-[48%] mb-4"
          >
            <NoteIcon
              irl={item.cover ? { uri: item.cover } : require("../assets/images/psyche-splash.png")}
              title={item.title}
            />
          </Pressable>
        )}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={renderEmptyListComponent}
      />

      <Modal animationType="slide" transparent visible={modalVisible}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.centeredView}
        >
          <View className="w-4/5 bg-[#2a2a38] rounded-lg p-6 items-center shadow-lg">
            <Text style={{ fontFamily: "jura" }} className="text-white text-2xl mb-4">
              Add New Board
            </Text>
            <TextInput   
              className="border border-purple-300 rounded-md text-white w-full text-center p-3 mb-6"  
              onChangeText={setTitle}  
              value={title}  
              placeholder="Board Name" 
              placeholderTextColor="#aaa"
            />
           <View  className="flex  m-1 flex-row-reverse p-4 gap-2   justify-center items-center " > 
            <Pressable
              onPress={handleAddNewBoard}
              className="bg-[#9715FA]   active:bg-[#6a0fba] py-3 px-6 rounded-md"
            >
              <Text style={{ fontFamily: "jura" }} className="text-white text-lg">
                Add Board
              </Text>
            </Pressable>
            <Pressable 
             onPress={()=>(setModalVisible(false))}
            
            className="bg-red-500    rounded-md px-6 active:bg-red-600 py-3"  >
              <Text  style={{fontFamily:"jura"}} className="text-white text-lg  " >cancel</Text>
            </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
});

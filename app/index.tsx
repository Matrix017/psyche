import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatDistanceToNow } from "date-fns";
import { MoreVertical, Edit3, Trash2 } from "lucide-react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {LinearGradient} from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Define the Note interface for the data structure
interface NoteInterface {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

export default function NotesList() {
  const [notes, setNotes] = useState<NoteInterface[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingNote, setEditingNote] = useState<NoteInterface | null>(null);
  const [menuVisibleId, setMenuVisibleId] = useState<number | null>(null);

  // 🧠 Load notes from storage on mount
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const saved = await AsyncStorage.getItem("notes");
        if (saved) setNotes(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load notes", err);
      }
    };
    loadNotes();
  }, []);

  // 💾 Save notes whenever state changes
  useEffect(() => {
    AsyncStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // ➕ Add or edit note
  const saveNote = () => {
    if (!title.trim() || !content.trim()) return;

    if (editingNote) {
      updateNote(title, content);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        content,
        createdAt: new Date().toISOString(),
      };
      setNotes((prev) => [...prev, newNote]);
    }

    resetModal();
  };

  // 📝 Update
  const updateNote = (title: string, content: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === editingNote?.id ? { ...note, title, content } : note
      )
    );
  };

  // 🗑️ Delete
  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    setMenuVisibleId(null);
  };

  // ✏️ Edit
  const editNote = (note: NoteInterface) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingNote(note);
    setShowModal(true);
    setMenuVisibleId(null);
  };

  // 🧹 Reset modal
  const resetModal = () => {
    setTitle("");
    setContent("");
    setEditingNote(null);
    setShowModal(false);
  };
const { top, bottom } = useSafeAreaInsets();
/*  this is the start of the page function throught the return */  
return (
    
   
    
    <LinearGradient  
   colors={[  '#9715FA','#3F2963','#1E2028']}
    style={{flex:1,  paddingTop: top, paddingBottom: bottom ,}}
    >
    
      <Text style={{ fontFamily: "jura" }} className="text-white text-4xl">
        Notes
      </Text>

      {/* ➕ Add Button */}
      <Pressable
        onPress={() => setShowModal(true)}
        className="w-20 h-20 flex justify-center items-center p-0 absolute z-10 bottom-28 right-10 bg-[#3F2963] active:bg-[#9715FA] rounded-md"
      >
        <FontAwesome6 name="add" size={20} color="white" />
      </Pressable>

      {/* Notes List */}
      {notes.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-400">No notes yet 😴</Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="bg-[#161921] p-4 m-2 rounded-xl relative">
              {/* Header with title + menu */}
              <View className="flex-row justify-between items-center">
                <Text
                  style={{ fontFamily: "jura" }}
                  className="text-white text-[20px] font-semibold"
                >
                  {item.title}
                </Text>

                <Pressable
                  onPress={() =>
                    setMenuVisibleId(menuVisibleId === item.id ? null : item.id)
                  }
                >
                  <MoreVertical color="white" size={20} />
                </Pressable>
              </View>

              {/* Content */}
              <Text className="text-gray-300 text-[16px] mt-2">
                {item.content}
              </Text>
              <Text className="text-gray-500 text-[12px] mt-1">
                {formatDistanceToNow(new Date(item.createdAt), {
                  addSuffix: true,
                })}
              </Text>

              {/* Floating edit/delete menu */}
              {menuVisibleId === item.id && (
                <View className="absolute top-10 right-3 bg-[#1e232d] p-3 rounded-lg shadow-lg z-10">
                  <Pressable
                    onPress={() => editNote(item)}
                    className="flex-row items-center mb-3 active:opacity-30 "
                  >
                    <Edit3 color="#4ADE80" size={18} />
                    <Text className="text-green-400 ml-2">Edit</Text>
                  </Pressable>

                  <Pressable
                    onPress={() => deleteNote(item.id)}
                    className="flex-row items-center mt-3 active:opacity-30 "
                  >
                    <Trash2 color="#F87171" size={18} />
                    <Text className="text-red-400 ml-2">Delete</Text>
                  </Pressable>
                </View>
              )}
            </View>
          )}
        />
      )}

      {/* Modal for Adding/Editing Note */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={resetModal}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-[#1e222d] p-6 rounded-t-2xl">
            <Text className="text-white text-xl font-semibold mb-3">
              {editingNote ? "Edit Note ✏️" : "New Note 📝"}
            </Text>

            <TextInput
              placeholder="Title"
              placeholderTextColor="#aaa"
              value={title}
              onChangeText={setTitle}
              className="bg-[#2a2f3a] text-white p-3 rounded-lg mb-3"
            />
            <TextInput
              placeholder="Content"
              placeholderTextColor="#aaa"
              value={content}
              onChangeText={setContent}
              multiline
              className="bg-[#2a2f3a] text-white p-3 rounded-lg mb-4 h-32"
            />

            <View className="flex-row justify-between">
              <Pressable
                onPress={resetModal}
                className="bg-gray-500 p-3 rounded-lg flex-1 mr-2"
              >
                <Text className="text-white text-center">Cancel</Text>
              </Pressable>

              <Pressable
                onPress={saveNote}
                className="bg-blue-600 p-3 rounded-lg flex-1 ml-2"
              >
                <Text className="text-white text-center">
                  {editingNote ? "Update" : "Save"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
       </LinearGradient>
  

   
  );
}

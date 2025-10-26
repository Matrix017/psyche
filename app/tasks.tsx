import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Modal,
  TextInput,
  Pressable,
  Button,
  Alert,
  Platform,
} from "react-native";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { MoreVertical, Trash2, Bell } from "lucide-react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from "expo-linear-gradient";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";



// Define task type
interface Task {
  id: number;
  description: string;
  reminderTime: Date | null;
}

export default function TasksList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTaskDesc, setNewTaskDesc] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [reminderTime, setReminderTime] = useState<Date | null>(null);

  // 📱 Ask for notification permissions & load stored tasks
  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Enable notifications for reminders to work!");
      }

      // 🧠 Load tasks from storage
      const savedTasks = await AsyncStorage.getItem("tasks");
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        // Convert stored ISO strings back to Date objects
        const converted = parsed.map((task: any) => ({
          ...task,
          reminderTime: task.reminderTime ? new Date(task.reminderTime) : null,
        }));
        setTasks(converted);
      }
    })();
  }, []);

  // 💾 Save tasks whenever state changes
  useEffect(() => {
    AsyncStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTaskDesc.trim()) return Alert.alert("Error", "Task can't be empty!");

    const newTask: Task = {
      id: Date.now(),
      description: newTaskDesc,
      reminderTime,
    };

    setTasks((prev) => [...prev, newTask]);
    setNewTaskDesc("");
    setReminderTime(null);
    setModalVisible(false);
  };

  const deleteTask = (id: number) => setTasks(tasks.filter((t) => t.id !== id));

  const scheduleReminder = async (task: Task) => {
    if (!task.reminderTime)
      return Alert.alert("No Reminder", "This task doesn’t have a reminder set!");

    await Notifications.scheduleNotificationAsync({
  content: {
    title: "Task Reminder ⏰",
    body: task.description,
  },
  trigger: task.reminderTime as any, // 😅 hush TS
});


    Alert.alert(
      "Reminder Set!",
      `You’ll get a reminder at ${task.reminderTime.toLocaleTimeString()}`
    );
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) setReminderTime(selectedDate);
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View className="bg-[#161921] rounded-xl p-4 m-2">
      <View className="flex-row justify-between items-center">
        <Text className="text-white text-base flex-1">{item.description}</Text>
        <Pressable>
          <MoreVertical color="white" size={22} />
        </Pressable>
      </View>

      <View className="flex-row gap-4 mt-2">
        <Pressable onPress={() => scheduleReminder(item)} className="p-2">
          <Bell color="#aaa" size={18} />
        </Pressable>
        <Pressable onPress={() => deleteTask(item.id)} className="p-2">
          <Trash2 color="#f55" size={18} />
        </Pressable>
      </View>

      {item.reminderTime && (
        <Text className="text-gray-500 text-xs mt-1">
          Reminder: {item.reminderTime.toLocaleTimeString()}
        </Text>
      )}
    </View>
  );
const { top, bottom } = useSafeAreaInsets();

  return (
   
   <LinearGradient  
   colors={[  '#9715FA','#3F2963','#1E2028']}
       style={{flex:1,  paddingTop: top, paddingBottom: bottom ,}}
       >
     

      <Text style={{ fontFamily: "jura" }} className="text-white text-4xl">
        Tasks
      </Text>


      <Pressable
        onPress={() => setModalVisible(true)}
        className="w-20 h-20 flex justify-center items-center p-0 absolute z-10 bottom-10 right-10 bg-[#3F2963] active:bg-[#9715FA] rounded-md"
      >
        <FontAwesome6 name="add" size={20} color="white" />
      </Pressable>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTask}
      />

      {/* 🧩 Modal for adding new task */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-[#161921] rounded-t-2xl p-6">
            <Text className="text-white text-xl mb-3 font-semibold">New Task</Text>

            <TextInput
              placeholder="What do you need to do?"
              placeholderTextColor="#aaa"
              value={newTaskDesc}
              onChangeText={setNewTaskDesc}
              className="bg-[#1f2430] text-white p-3 rounded-lg mb-3"
              multiline
            />

            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="bg-[#1f2430] p-3 rounded-lg mb-4"
            >
              <Text className="text-white text-center">
                {reminderTime
                  ? `Reminder set for ${reminderTime.toLocaleTimeString()}`
                  : "Set Reminder Time ⏰"}
              </Text>
            </Pressable>

            {showDatePicker && (
              <DateTimePicker
                value={reminderTime || new Date()}
                mode="time"
                is24Hour={true}
                display="spinner"
                onChange={handleDateChange}
              />
            )}

            <Button title="Save Task" onPress={addTask} />
            <Pressable onPress={() => setModalVisible(false)} className="mt-3">
              <Text className="text-center text-gray-400">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

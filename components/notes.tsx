import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";

// Define the props type
interface NotesProps {
  title: string;
  content: string;
  date: string;
}

export default function Note({ title, content ,date}: NotesProps) {
  // 🧠 useState stores the date of creation
  const [createdAt, setCreatedAt] = useState("");

  // 🕓 This runs only ONCE when the component is first made
  useEffect(() => {
    const now = new Date().toDateString();
    setCreatedAt(now);
  }, []);

  return (
   <View className="flex-1 items-start bg-[#161921] m-2 p-4 rounded-xl">
      <Text style={{fontFamily:"jura"}}  className="text-white  text-2xl  text-[20px] mb-2 font-semibold">{title}</Text>
      <Text className="text-gray-300 text-[16px] mb-1">{content}</Text>
      <Text className="text-gray-500 text-[12px]">{createdAt}</Text>
    </View>
  );
}

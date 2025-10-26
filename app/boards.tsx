import React, { useState } from "react";
import { SafeAreaView, Text, View, Pressable,Modal,TextInput,Alert } from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";




export default function Boards() {
  const [boards, setBoards] = useState<string[]>([]);
  const [addedBoards, setAddedBoards] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  

  const addBoard = () => {
    setAddedBoards(true);
    setClicked(true);
    // immutably add a new board
    setBoards((prev) => [...prev, "new board"]);
    // alternative: setBoards(prev => prev.concat("new board"));

  };
const { top, bottom } = useSafeAreaInsets();

  return (
    
        <LinearGradient  
        colors={[  '#9715FA','#3F2963','#1E2028']}
        style={{flex:1,  paddingTop: top, paddingBottom: bottom ,}}
        >

      
            <Text style={{ fontFamily: "jura" }} className="text-white text-4xl">
              Boards
            </Text>
      
        <Pressable
              onPress={() => setModalVisible(true)}
              className="w-20 h-20 flex justify-center items-center p-0 absolute z-10 bottom-10 right-10 bg-[#3F2963] active:bg-[#9715FA] rounded-md"
            >
              <FontAwesome6 name="add" size={20} color="white" />
            </Pressable>
      {addedBoards ? <Text>no boards</Text> : null}

      
   <Modal
        animationType="slide"
        transparent={true}
        visible={clicked}
        onRequestClose={() => {
          setClicked(!clicked);
        }}
        onDismiss={() => setClicked(false)}

      >
     <View className="flex-1 justify-center items-center bg-black/40 p-4">
        <text className="text-white p-2 "  >Add new board</text>
        <TextInput   className="border border-purple-300 rounded-md text-center p-3 "  placeholder="board name" placeholderTextColor="#aaa"></TextInput>    
        

     </View>
   </Modal>


</LinearGradient>

  );
}
import React, { useState } from "react";
import { SafeAreaView, Text, View, Pressable,Modal,TextInput,Alert } from "react-native";

export default function Boards() {
  const [boards, setBoards] = useState<string[]>([]);
  const [addedBoards, setAddedBoards] = useState(false);
  const [clicked, setClicked] = useState(false);

  const addBoard = () => {
    setAddedBoards(true);
    setClicked(true);
    // immutably add a new board
    setBoards((prev) => [...prev, "new board"]);
    // alternative: setBoards(prev => prev.concat("new board"));

  };

  return (
    <SafeAreaView className="flex-1 bg-[#0d1117] p-4">
      <Text>Boards</Text>
      {addedBoards ? <Text>no boards</Text> : null}

      <View>
        <Pressable
          onPress={() => addBoard()}
          className="bg-blue-500 p-4 rounded-md"
        >
          <Text>Add board </Text>
        </Pressable>
      </View>

   <Modal
        animationType="slide"
        transparent={true}
        visible={clicked}
        onRequestClose={() => {
          setClicked(!clicked);
        }}
      >
     <View>
        <text>Add new board</text>
        <TextInput placeholder="board name" placeholderTextColor="#aaa"></TextInput>    


     </View>



      </Modal>




    </SafeAreaView>
  );
}
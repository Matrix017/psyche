import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Board {
  cover: any;
  id: string;
  title: string;
  images: string[];
  coverImage?: string;
}

interface BoardsContextType {
  boards: Board[];
  addBoard: (title: string) => void;
  addImagesToBoard: (id: string, images: string[]) => void;
  getBoardById: (id: string) => Board | undefined;
}

const BoardsContext = createContext<BoardsContextType>({
  boards: [],
  addBoard: () => {},
  addImagesToBoard: () => {},
  getBoardById: () => undefined,
});

export const BoardsProvider = ({ children }: { children: React.ReactNode }) => {
  const [boards, setBoards] = useState<Board[]>([]);

  // Load boards from storage on start
  useEffect(() => {
    const loadBoards = async () => {
      try {
        const saved = await AsyncStorage.getItem("boards");
        if (saved) setBoards(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load boards:", err);
      }
    };
    loadBoards();
  }, []);

  // Save whenever boards change
  useEffect(() => {
    AsyncStorage.setItem("boards", JSON.stringify(boards));
  }, [boards]);

  // ✅ Add a new board
  const addBoard = (title: string) => {
    const newBoard: Board = {
      id: Date.now().toString(),
      title,
      images: [],
      coverImage: undefined,
      cover: undefined
    };
    setBoards((prev) => [...prev, newBoard]);
  };

  // ✅ Add images to an existing board
  const addImagesToBoard = (id: string, newImages: string[]) => {
    setBoards((prev) =>
      prev.map((board) =>
        board.id === id
          ? {
              ...board,
              images: [...board.images, ...newImages],
              coverImage: newImages[newImages.length - 1], // latest image as cover
            }
          : board
      )
    );
  };

  // ✅ Get a single board by ID
  const getBoardById = (id: string) => boards.find((b) => b.id === id);

  return (
    <BoardsContext.Provider value={{ boards, addBoard, addImagesToBoard, getBoardById }}>
      {children}
    </BoardsContext.Provider>
  );
};

export const useBoards = () => useContext(BoardsContext);

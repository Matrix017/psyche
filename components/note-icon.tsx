import { Text, View, Image } from "react-native";

interface Props {
  title: string;
  irl: any;
}

export default function NoteIcon({ irl, title }: Props) {
  return (
    <View className="w-36 h-44 bg-gray-800 rounded-lg justify-start items-center shadow-lg shadow-black/50 overflow-hidden">
      {/* Image section */}
      <Image
        source={irl}
        className="w-full h-full rounded-lg"
        resizeMode="cover"
      />

      {/* Title */}
      
        <Text
          className="text-white text-center  absolute mt-3 font-semibold text-base"
          numberOfLines={1}
        >
          {title}
        </Text>
      
    </View>
  );
}

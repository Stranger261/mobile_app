import { Image, Text, View, Pressable } from "react-native";
import { PlaceDetailType } from "../../configs/types";

const PlaceItem = ({
  id,
  title,
  imageUrl,
  address,
  location,
}: PlaceDetailType) => {
  return (
    <Pressable>
      <Image />
      <View>
        <Text>TITLE</Text>
        <Text>ADDRESS</Text>
      </View>
    </Pressable>
  );
};

export default PlaceItem;

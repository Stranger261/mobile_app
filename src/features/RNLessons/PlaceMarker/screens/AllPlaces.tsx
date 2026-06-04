import { View } from "react-native";
import PlaceList from "../components/Places/PlaceList";

const AllPlaces = () => {
  return (
    <View style={{ flex: 1 }}>
      <PlaceList places={[]} />
    </View>
  );
};

export default AllPlaces;

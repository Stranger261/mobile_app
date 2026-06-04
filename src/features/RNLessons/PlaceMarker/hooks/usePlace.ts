import { Alert } from "react-native";
import Place from "../models/place";
import { PlaceDetailProp } from "./../configs/types";
export const usePlace = () => {
  const addPlace = (placeDetails: PlaceDetailProp) => {
    if (
      !placeDetails.address ||
      !placeDetails.location ||
      !placeDetails.title
    ) {
      return Alert.alert("Please enter valid address, location, and title.");
    }

    const newPlace = new Place(placeDetails);
    console.log(newPlace);
  };
  return { addPlace };
};

import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type PlaceDetailType = {
  id: string;
  title: string;
  imageUrl: string;
  address: string;
  location: LocationType;
};
export type PlaceDetailProp = Omit<PlaceDetailType, "id">;

export type LocationType = {
  lat: number;
  lng: number;
};

export type RootStackParamList = {
  AllPlaces: undefined;
  AddPlace: undefined;
};
export type RootStackNavigation = NativeStackNavigationProp<RootStackParamList>;

// if have more than 1 nav stack like bottom tabs and stack navigation then it is nested.
// export type RootStackNav<K extends keyof RootStackParamList> =
//   NativeStackNavigationProp<RootStackParamList, K>;

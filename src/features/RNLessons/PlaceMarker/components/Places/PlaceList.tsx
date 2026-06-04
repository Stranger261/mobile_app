import { FlatList, ListRenderItem, View } from "react-native";

import { PlaceDetailType } from "../../configs/types";
import PlaceItem from "./PlaceItem";
import EmptyPlacesState from "../EmptyState";

type PlaceListProps = {
  places: PlaceDetailType[];
};

const PlaceList = ({ places }: PlaceListProps) => {
  const renderPlaceItem: ListRenderItem<PlaceDetailType> = (itemData) => (
    <PlaceItem {...itemData.item} />
  );

  if (!places || places.length === 0) {
    return (
      <EmptyPlacesState message="No Places added yet - start adding some" />
    );
  }

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => item.id}
      renderItem={renderPlaceItem}
    />
  );
};

export default PlaceList;

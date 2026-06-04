import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useForm } from "../../hooks/useForm";
import EmptyState from "../EmptyState";
import Ionicons from "@react-native-vector-icons/ionicons";
import { usePlace } from "../../hooks/usePlace";
import CustomButton from "../CustomButton";

const PlaceForm = () => {
  const { placeData, updateField, takeImageHandler, getLocationHandler } =
    useForm();
  const { addPlace } = usePlace();

  return (
    <ScrollView>
      <View style={styles.formCont}>
        <Text style={styles.text}>Title</Text>
        <TextInput
          onChangeText={(text) => updateField("title", text)}
          value={placeData.title}
          style={styles.input}
        />
        <View style={styles.imageCont}>
          <View style={styles.image}>
            {placeData.imageUrl ? (
              <Image
                source={{ uri: placeData.imageUrl }}
                style={{ width: "100%", height: 200 }}
                resizeMode="cover"
              />
            ) : (
              <EmptyState
                message="No image taken yet."
                textStyle={{ color: "#000" }}
              />
            )}
          </View>
          <CustomButton
            title="Take image"
            icon="camera"
            onPress={takeImageHandler}
            size={20}
            color="#92beed"
          />
        </View>

        <View style={styles.imageCont}>
          <View style={styles.image}>
            {placeData.location.lat || placeData.location.lng ? (
              <Image />
            ) : (
              <EmptyState
                message="No location picked yet."
                textStyle={{ color: "#000" }}
              />
            )}
          </View>
          <View style={styles.locationBtnCont}>
            <View>
              <CustomButton
                title="Locate User"
                icon="location"
                onPress={getLocationHandler}
                size={20}
                color="#92beed"
              />
            </View>

            <View>
              <CustomButton
                title="Pick on map"
                icon="map"
                onPress={takeImageHandler}
                size={20}
                color="#92beed"
              />
            </View>
          </View>
        </View>

        <Pressable style={styles.addBtn} onPress={() => addPlace(placeData)}>
          <Text style={styles.addText}>Add Place</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  formCont: {
    height: "100%",
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 10,
  },
  text: {
    fontSize: 16,
    color: "#92bedd",
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#92bedd",
    borderBottomColor: "#0f5689",
    borderBottomWidth: 2,
    fontSize: 16,
    height: 50,
    paddingLeft: 10,
  },
  imageCont: {
    gap: 10,
  },
  image: {
    height: 200,
    width: "100%",
    backgroundColor: "#92bedd",
    borderRadius: 6,
  },
  locationBtnCont: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  addBtn: {
    backgroundColor: "#4141d8",
    paddingVertical: 10,
    borderRadius: 6,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
});

export default PlaceForm;

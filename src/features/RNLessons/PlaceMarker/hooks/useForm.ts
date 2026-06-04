import { useState } from "react";
import {
  launchCameraAsync,
  useCameraPermissions,
  PermissionStatus as ImagePermissionStatus,
} from "expo-image-picker";
import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus as LocationPermissionStatus,
} from "expo-location";

import { PlaceDetailProp } from "../configs/types";
import { Alert } from "react-native";

type PermissionType = {
  permissionInfo: {
    granted: boolean;
    canAskAgain: boolean;
  } | null;
  requestPermission: () => Promise<{ granted: boolean }>;
  errorMessage: string;
};

export const useForm = () => {
  // for ios
  const [cameraPermissionInformation, requestCameraPermission] =
    useCameraPermissions();

  // location API
  const [locationPermissionInformation, locationReqestPermission] =
    useForegroundPermissions();

  const [placeData, setPlaceData] = useState<PlaceDetailProp>({
    title: "",
    imageUrl: "",
    address: "",
    location: { lat: 0, lng: 0 },
  });

  const updateField = <K extends keyof PlaceDetailProp>(
    field: K,
    value: PlaceDetailProp[K],
  ): void => {
    setPlaceData((prev) => ({ ...prev, [field]: value }));
  };

  const verifyPermission = async ({
    permissionInfo,
    requestPermission,
    errorMessage,
  }: PermissionType): Promise<boolean> => {
    if (permissionInfo?.granted) {
      return true;
    }

    if (!permissionInfo?.canAskAgain) {
      Alert.alert("Insufficient Permissions!", errorMessage);
      return false;
    }

    const permissionResponse = await requestPermission();

    return permissionResponse.granted;
  };

  const takeImageHandler = async (): Promise<void> => {
    try {
      const hasPermissions = await verifyPermission({
        permissionInfo: cameraPermissionInformation,
        requestPermission: requestCameraPermission,
        errorMessage: "You need to grant camera permission to use this app.",
      });

      if (!hasPermissions) return;

      const image = await launchCameraAsync({
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.5,
      });

      if (image.canceled) {
        return;
      }

      const imageUri = image.assets?.[0]?.uri;

      if (!imageUri) {
        return;
      }

      updateField("imageUrl", imageUri);
    } catch (error) {
      console.error("Camera error:", error);
    }
  };

  const getLocationHandler = async (): Promise<void> => {
    try {
      const hasPermission = await verifyPermission({
        permissionInfo: locationPermissionInformation,
        requestPermission: locationReqestPermission,
        errorMessage: "You need to grant camera permission to use this app.",
      });

      if (!hasPermission) return;

      const location = await getCurrentPositionAsync();

      if (!location) return;

      updateField("location", {
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
    } catch (error) {
      console.log("Location error: ", error);
    }
  };

  const pickOnMapHandler = async (): Promise<void> => {};

  return {
    placeData,
    updateField,
    takeImageHandler,
    getLocationHandler,
    pickOnMapHandler,
  };
};

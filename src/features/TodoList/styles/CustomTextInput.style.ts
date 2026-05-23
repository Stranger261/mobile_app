import { StyleSheet } from "react-native";

export const textInputStyle = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
    color: "#333",
  },
  container: {
    paddingHorizontal: 8,
    borderRadius: 6,
    paddingVertical: 6,
  },
  input: {
    fontSize: 14,
    color: "#fff",
  },
  focused: {
    borderColor: "#2196F3",
  },
  error: {
    borderColor: "#D32F2F",
  },
  errorText: {
    marginTop: 4,
    color: "#D32F2F",
    fontSize: 12,
  },
  disabled: {
    opacity: 0.5,
  },
});

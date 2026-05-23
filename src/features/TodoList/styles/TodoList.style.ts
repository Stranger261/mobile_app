import { StyleSheet } from "react-native";

export const todoListStyle = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
    gap: 14,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greeting: {
    fontSize: 12,
    marginBottom: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: "500",
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#4F46E5",
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dayPill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0.5,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  dayPillText: {
    fontSize: 13,
    fontWeight: "500",
  },
  filterPill: {
    backgroundColor: "transparent",
    borderWidth: 0.5,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterPillActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  filterPillText: {
    fontSize: 13,
  },
  filterPillTextActive: {
    color: "#fff",
    fontWeight: "500",
  },
  divider: {
    height: 0.5,
    marginHorizontal: 20,
  },
  listWrap: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 8,
  },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 15,
    color: "#6B7280",
  },
  emptySub: {
    fontSize: 13,
    color: "#4B5563",
    textAlign: "center",
    paddingHorizontal: 40,
  },
});

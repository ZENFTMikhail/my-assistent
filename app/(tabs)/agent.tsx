import { MicroButton } from "@/components/UI/MicroButton";
import { StyleSheet, View } from "react-native";

export default function AIAgentScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <MicroButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#476971ff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#666",
  },
});

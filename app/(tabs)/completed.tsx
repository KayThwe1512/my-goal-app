import Header from "@/component/Header";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const CompleteScreen = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Header
        title="Completed Goals"
        onAboutPress={() => router.push("/about")}
      />
      <Text>CompleteScreen</Text>
    </View>
  );
};

export default CompleteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

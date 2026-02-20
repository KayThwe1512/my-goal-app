import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AboutScreen = () => {
  const router = useRouter();

  const pressHandler = () => {};
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../assets/target.png")}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>About Page</Text>
      </View>
      <View style={{ paddingVertical: 30, flex: 1 }}>
        <Text style={styles.description}>
          This is the Goals app where you can track and manage your daily goals
        </Text>
        <Text style={styles.text}>Features</Text>
        <View style={styles.listBox}>
          <Text style={styles.description}>• Add new goal</Text>
          <Text style={styles.description}>• Mark goals as complet</Text>
          <Text style={styles.description}>• Track your progres</Text>
        </View>
      </View>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text>Back</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "column",
    backgroundColor: "#346d8bd8",
    borderBottomStartRadius: 30,
    borderBottomEndRadius: 30,
    width: "100%",
    height: "30%",
    justifyContent: "center",
    alignItems: "center",
    rowGap: 8,
    paddingTop: 40,
  },
  listBox: {
    paddingStart: 20,
    rowGap: 3,
  },
  backBtn: {
    justifyContent: "center",
    backgroundColor: "#346d8bd8",
    width: "90%",
    height: 50,
    paddingHorizontal: 20,
    marginHorizontal: 20,
    borderRadius: 5,
  },
  title: {
    fontWeight: "bold",
    fontSize: 25,
    color: "#fff",
  },
  image: {
    width: 90,
    height: 90,
  },
  description: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  text: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#346d8b",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
});

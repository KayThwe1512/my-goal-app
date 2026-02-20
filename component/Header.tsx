import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

type Headerprops = {
  title: string;
  onAboutPress: () => void;
};

const Header = ({ title, onAboutPress }: Headerprops) => (
  <View style={styles.container}>
    <View style={styles.titleBox}>
      <Text style={styles.text}>{title}</Text>
      <Image
        source={require("../assets/target.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
    <View style={styles.infoBox}>
      <Ionicons
        name="information-circle-sharp"
        size={25}
        color={"#fff"}
        onPress={onAboutPress}
      />
    </View>
  </View>
);

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#346d8bd8",
    borderBottomStartRadius: 30,
    borderBottomEndRadius: 30,
    paddingTop: 15,
    paddingHorizontal: 20,
    width: "100%",
    height: "14%",
    justifyContent: "center",
    alignItems: "center",
  },
  titleBox: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    columnGap: 10,
  },
  infoBox: {
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: 22,
    top: 45,
  },
  text: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#fff",
  },
  image: {
    width: 35,
    height: 35,
  },
});

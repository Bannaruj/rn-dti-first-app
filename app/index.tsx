import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>Kitti เป็นเกย์</Text>
      <Text style={styles.yy}>Kitti เป็นเลสเบี้ยน</Text>
      <Link href={"/about"} style={styles.zz}>
        ไปหน้า About
      </Link>
      <Link href={"/contact"} style={styles.zz}>
        ไปหน้า Contact
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  xx: {
    color: "#ff0000",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
  },
  yy: {
    color: "#00ff00",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 15,
  },
  zz: {
    backgroundColor: "#ff8000",
    padding: 10,
    margin: 10,
    borderRadius: 5,
    textAlign: "center",
  },
});

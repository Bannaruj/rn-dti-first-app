import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function about() {
  return (
    <View>
      <Text style={styles.aa}>about</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  aa: {
    fontWeight: "bold",
  },
});

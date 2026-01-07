import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "INDEX",
          headerTitleAlign: "center",
          headerTitleStyle: {
            color: "#ffff",
          },
          headerStyle: {
            backgroundColor: "#ff0",
          },
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "ABOUT",
        }}
      />
      <Stack.Screen
        name="contact"
        options={{
          title: "CONTACT",
        }}
      />
    </Stack>
  );
}

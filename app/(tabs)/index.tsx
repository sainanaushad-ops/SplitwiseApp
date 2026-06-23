import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F5F5",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "black",
        }}
      >
        Splitwise 
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "gray",
          marginTop: 10,
          textAlign: "center",
        }}
      >
        Manage expenses with friends
      </Text>

        <TouchableOpacity
          onPress={() => router.push("/create_group")}
          style={{
          backgroundColor: "#2ECC71",
          width: "auto",
          padding: 20,
          borderRadius: 20,
          marginTop: 40,
          alignItems: "center",
          }}
        >
        <Text
          style={{
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Create New Group
        </Text>
      </TouchableOpacity>
    </View>
  );
}
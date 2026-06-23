import { router, Stack } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateGroup() {
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [members, setMembers] = useState<string[]>([]);

  const addMember = () => {
    if (memberName.trim() === "") return;

    setMembers([...members, memberName]);
    setMemberName("");
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={{
          flex: 1,
          backgroundColor: "#F5F5F5",
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            marginTop: 60,
          }}
        >
          Create Group
        </Text>

        <TextInput
          placeholder="Enter group name"
          placeholderTextColor="#666"
          value={groupName}
          onChangeText={setGroupName}
          style={{
            backgroundColor: "white",
            padding: 18,
            borderRadius: 15,
            marginTop: 30,
            fontSize: 18,
          }}
        />

        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 40,
          }}
        >
          Members
        </Text>

        <TextInput
          placeholder="Enter member name"
          placeholderTextColor="#666"
          value={memberName}
          onChangeText={setMemberName}
          style={{
            backgroundColor: "white",
            padding: 18,
            borderRadius: 15,
            marginTop: 20,
            fontSize: 18,
          }}
        />

        <TouchableOpacity
          onPress={addMember}
          style={{
            backgroundColor: "#3498DB",
            padding: 16,
            borderRadius: 15,
            marginTop: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            + Add Member
          </Text>
        </TouchableOpacity>

        {members.map((member, index) => (
          <View
            key={index}
            style={{
              backgroundColor: "white",
              padding: 18,
              borderRadius: 15,
              marginTop: 15,
            }}
          >
            <View
               style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
               }}
            >
              <Text
                style={{
                    fontSize: 18,
                }}
              >
                👤 {member}
              </Text>

             <TouchableOpacity
                 onPress={() => {
                    const updated = members.filter(
                     (_, i) => i !== index
                    );
                    setMembers(updated);
                 }}
            >
                 <Text
                    style={{
                     color: "red",
                     fontSize: 18,
                     fontWeight: "bold",
                    }}
                >
                   ✕
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity
            onPress={() => router.push({
                                pathname: "/add_expense",
                                params: {
                                    members: JSON.stringify(members),
                                },
                            })}
        
            style={{
                backgroundColor: "#34C759",
                padding: 20,
                borderRadius: 15,
                marginTop: 30,
            }}
        >
         <Text
            style={{
                color: "white",
                textAlign: "center",
                fontSize: 22,
                fontWeight: "bold",
            }}
         >
            Continue
         </Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}
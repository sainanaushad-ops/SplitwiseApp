import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddExpense() {
    const { members } = useLocalSearchParams();

    const membersList = members
        ? JSON.parse(members as string)
        : [];

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<
    { description: string; amount: string; paidBy: string }[]
  >([]);
  const [paidBy, setPaidBy] = useState("");
  const totalAmount = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );
  const sharePerPerson =
        membersList.length > 0
            ? totalAmount / membersList.length
            : 0;
  const balances = membersList.map((member: string) => {
    const paid = expenses
      .filter((expense) => expense.paidBy === member)
      .reduce((sum, expense) => sum + Number(expense.amount), 0);

    return {
      name: member,
      balance: paid - sharePerPerson,
    };
  });

  const settlements = [];

console.log("Balances:", balances);

  const debtors = balances
    .filter((p: any) => p.balance < 0)
    .map((p: any) => ({
      ...p,
      balance: Math.abs(p.balance),
    }));
  console.log("Debtors:", debtors);

  const creditors = balances
    .filter((p: any) => p.balance > 0)
    .map((p: any) => ({ ...p }));
  console.log("Creditors:", creditors);

  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const amount = Math.min(
      debtor.balance,
      creditor.balance
    );

    settlements.push({
      from: debtor.name,
      to: creditor.name,
      amount,
    });

    debtor.balance -= amount;
    creditor.balance -= amount;

    if (debtor.balance === 0) i++;
    if (creditor.balance === 0) j++;
  }

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    
    <ScrollView
      contentContainerStyle={{
        backgroundColor: "#f2f2f2",
        padding: 20,
        paddingBottom: 300,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 40,
          color: "black",
        }}
      >
        Add Expense
      </Text>

      <TextInput
        placeholder="Expense description"
        placeholderTextColor="#666"
        value={description}
        onChangeText={setDescription}
        style={{
          backgroundColor: "white",
          padding: 18,
          borderRadius: 15,
          marginTop: 30,
          fontSize: 18,
        }}
      />

      <TextInput
        placeholder="Amount"
        placeholderTextColor="#666"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{
          backgroundColor: "white",
          padding: 18,
          borderRadius: 15,
          marginTop: 20,
          fontSize: 18,
        }}
      />

      <TextInput
        placeholder="Paid by"
        placeholderTextColor="#666"
        value={paidBy}
        onChangeText={setPaidBy}
        style={{
            backgroundColor: "white",
            padding: 18,
            borderRadius: 15,
            marginTop: 20,
            fontSize: 18,
        }}
      />

      <TouchableOpacity
        onPress={() => {
            if (!description || !amount) return;

            const newExpense = {
                description,
                amount,
                paidBy,
            };

            setExpenses([...expenses, newExpense]);

            setDescription("");
            setAmount("");
            setPaidBy("");
            Keyboard.dismiss();
        }}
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
                fontSize: 24,
                fontWeight: "bold",
            }}
        >
         Save Expense
        </Text>
      </TouchableOpacity>

      {expenses.map((expense, index) => (
        <View
            key={index}
            style={{
                backgroundColor: "white",
                padding: 18,
                borderRadius: 15,
                marginTop: 15,
                flexDirection: "row",
                justifyContent: "space-between",
            }}
        >
         <Text style={{ fontSize: 18 }}>
            {expense.description}
         </Text>

         <Text style={{ color: "gray" }}>
            Paid by: {expense.paidBy}
         </Text>

         <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            ₹{expense.amount}
         </Text>
        </View>
      ))}

      <Text
        style={{
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 30,
        }}
      >
        Settlement
      </Text>

      <Text
        style={{
            fontSize: 18,
            marginTop: 15,
        }}
      >
        Total: ₹{totalAmount}
      </Text>

      <Text
        style={{
            fontSize: 18,
            marginTop: 10,
        }}
      >
        Per Person: ₹{sharePerPerson.toFixed(2)}
      </Text>

      <Text
        style={{
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 30,
        }}
      >
        Balances
      </Text>

      {settlements.length === 0 ? (
        <Text
          style={{
            fontSize: 18,
            marginTop: 10,
          }}
        >
         Everyone is settled up 🎉
        </Text>
      ) : (
        settlements.map((item, index) => (
          <Text
            key={index}
            style={{
              fontSize: 18,
              marginTop: 10,
            }}
          >
           {item.from} owes {item.to} ₹{item.amount.toFixed(2)}
          </Text>
        ))
      )}

    </ScrollView>
    </>
  );
}
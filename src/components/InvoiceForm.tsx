import React from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Text } from "react-native-paper";
import { InvoiceFormType } from "../utils/calculations";

export default function InvoiceForm({
  form,
  onChange,
}: {
  form: InvoiceFormType;
  onChange: (field: keyof InvoiceFormType, value: string) => void;
}) {
  const field = (label: string, key: keyof InvoiceFormType) => (
    <TextInput
      mode="outlined"
      label={label}
      keyboardType={key === "name" ? "default" : "numeric"}
      value={key === "name" ? form[key] : form[key] === 0 ? "" : String(form[key])}
      onChangeText={(v) => onChange(key, v)}
      onBlur={() => {
        if (key !== "name") onChange(key, String(form[key]));
      }}
      style={styles.input}
    />
  );

  return (
    <View>
      <View style={styles.row}>
        {field("Qty", "qty")}
        {field("Price", "price")}
      </View>

      <View style={styles.row}>
        {field("Discount %", "discountPerc")}
        {field("Discount", "discount")}
      </View>

      <View style={styles.row}>
        {field("Tax %", "taxPerc")}
        {field("Tax", "tax")}
      </View>

      <Text style={styles.total}>Total: ₹{form.total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between" },
  input: { width: "48%", marginBottom: 12 },
  fullInput: { width: "100%", marginBottom: 16 },
  total: { fontSize: 20, fontWeight: "700", marginTop: 10 },
});
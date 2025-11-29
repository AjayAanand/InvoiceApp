import React from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Text } from "react-native-paper";
import { InvoiceFormType } from "../utils/calculations";

interface Props {
  form: InvoiceFormType;
  onChange: (field: keyof InvoiceFormType, value: string) => void;
}

export default function InvoiceForm({ form, onChange }: Props) {
  const field = (label: string, key: keyof InvoiceFormType) => (
    <TextInput
      mode="outlined"
      label={label}
      keyboardType="numeric"
      value={form[key] === 0 ? "" : String(form[key])}
      onChangeText={(v) => onChange(key, v)}
      onBlur={() => onChange(key, form[key] === 0 ? "0" : String(form[key]))}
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

      <Text style={styles.total}>Total: {form.total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  input: {
    width: "48%",
    marginBottom: 14,
  },
  total: { fontSize: 22, fontWeight: "700", marginTop: 10 },
});

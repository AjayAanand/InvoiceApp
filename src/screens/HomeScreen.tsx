import React, { useState, useEffect } from "react";
import { View, StyleSheet, FlatList, Text } from "react-native";
import { Button } from "react-native-paper";

import InvoiceForm from "../components/InvoiceForm";
import InvoiceCard from "../components/InvoiceCard";
import {
  emptyForm,
  recalcForm,
  calcSnapshot,
  InvoiceFormType,
} from "../utils/calculations";

export default function HomeScreen() {
  const [form, setForm] = useState<InvoiceFormType>(emptyForm()); 
  const [lastEdited, setLastEdited] = useState(""); 
  const [invoices, setInvoices] = useState<InvoiceFormType[]>([]); 

  const handleChange = (field: keyof InvoiceFormType, value: string) => {
    const num = value === "" ? 0 : Number(value);

    setForm((prev) => {
      const updated = { ...prev, [field]: num };
      const now = Date.now();

      if (field === "discountPerc") updated.t_discountPerc = now;
      if (field === "discount") updated.t_discount = now;
      if (field === "taxPerc") updated.t_taxPerc = now;
      if (field === "tax") updated.t_tax = now;

      return updated;
    });

    setLastEdited(field);
  };

  useEffect(() => {
    setForm((prev) => recalcForm(prev));
  }, [lastEdited]);

  const saveInvoice = () => {
    const snapshot = calcSnapshot(form);
    setInvoices([snapshot, ...invoices]);
    setForm(emptyForm());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Invoice Creator</Text>

      <InvoiceForm form={form} onChange={handleChange} />

      <Button mode="contained" onPress={saveInvoice} style={styles.saveBtn} disabled={form.total === 0}>
        Save Invoice
      </Button>

      <Text style={styles.subTitle}>Invoices</Text>

      <FlatList
        data={invoices}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => (
          <InvoiceCard item={item} onEdit={() => setForm(item)} />
        )}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, marginTop: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16 },
  saveBtn: { marginTop: 8 },
  subTitle: { fontSize: 18, fontWeight: "700", marginVertical: 20 },
});
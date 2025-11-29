import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  LayoutAnimation,
  UIManager,
  Platform,
  Alert,
} from "react-native";
import { Button } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

import InvoiceForm from "../components/InvoiceForm";
import InvoiceCard from "../components/InvoiceCard";

import {
  InvoiceFormType,
  emptyForm,
  recalcForm,
  calcSnapshot,
} from "../utils/calculations";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function HomeScreen() {
  const [form, setForm] = useState<InvoiceFormType>(emptyForm());       
  const [invoices, setInvoices] = useState<InvoiceFormType[]>([]);       
  const [editIndex, setEditIndex] = useState<number | null>(null);       

  useEffect(() => {
    (async () => {
      try {
        const data = await AsyncStorage.getItem("@invoices_v1");
        if (data) setInvoices(JSON.parse(data));
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@invoices_v1", JSON.stringify(invoices)).catch(() => {});
  }, [invoices]);

  const handleChange = (field: keyof InvoiceFormType, value: string) => {
    const num = value === "" ? 0 : Number(value);

    setForm((prev) => {
      let updated = { ...prev, [field]: num };

      const now = Date.now();
      if (field === "discountPerc") updated.t_discountPerc = now;
      if (field === "discount") updated.t_discount = now;
      if (field === "taxPerc") updated.t_taxPerc = now;
      if (field === "tax") updated.t_tax = now;

      updated = recalcForm(updated);

      return updated;
    });
  };

  const saveInvoice = () => {
    const snapshot = calcSnapshot(form);

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    if (editIndex !== null) {
      setInvoices((prev) => {
        const copy = [...prev];
        copy[editIndex] = snapshot; 
        return copy;
      });

      setEditIndex(null);
    }

    else {
      setInvoices((prev) => [snapshot, ...prev]);
    }

    setForm(emptyForm());
  };

  const editInvoice = (invoice: InvoiceFormType, index: number) => {
    setForm(invoice);
    setEditIndex(index);
  };

  const deleteInvoice = (index: number) => {
    Alert.alert("Delete Invoice?", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setInvoices((prev) => prev.filter((_, i) => i !== index));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {editIndex !== null ? "Edit Invoice" : "Create Invoice"}
      </Text>

      <InvoiceForm form={form} onChange={handleChange} />

      <Button mode="contained" onPress={saveInvoice} style={styles.saveBtn} disabled={form.qty === 0 || form.price === 0}>
        {editIndex !== null ? "Update Invoice" : "Save Invoice"}
      </Button>

      <Text style={styles.subTitle}>Invoices</Text>

      <FlatList
        data={invoices}
        numColumns={2}
        keyExtractor={(_, index) => String(index)}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item, index }) => (
          <InvoiceCard
            item={item}
            onEdit={() => editInvoice(item, index)}
            onDelete={() => deleteInvoice(index)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, marginTop: 22 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16 },
  saveBtn: { marginVertical: 10 },
  subTitle: { fontSize: 18, marginVertical: 12, fontWeight: "700" },
});
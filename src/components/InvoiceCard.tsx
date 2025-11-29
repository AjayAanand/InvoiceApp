import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text, IconButton } from "react-native-paper";
import { InvoiceFormType } from "../utils/calculations";

interface Props {
  item: InvoiceFormType;
  onEdit: () => void;
  onDelete: () => void;
}

export default function InvoiceCard({ item, onEdit, onDelete }: Props) {
  return (
    <Card style={styles.card}>
      <Card.Title
        title="Invoice"
        right={() => (
          <>
            <IconButton icon="pencil" onPress={onEdit} />
            <IconButton icon="delete" onPress={onDelete} />
          </>
        )}
      />

      <Card.Content>
        <Text>Qty: {item.qty}</Text>
        <Text>Price: {item.price}</Text>
        <Text>Discount: {item.discount}</Text>
        <Text>Tax: {item.tax}</Text>
        <Text style={styles.total}>Total: ₹{item.total}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", marginBottom: 14 },
  total: { marginTop: 6, fontWeight: "700" },
});

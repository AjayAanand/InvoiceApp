import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import { InvoiceFormType } from "../utils/calculations";

interface Props {
  item: InvoiceFormType;
  onEdit: () => void;
}

export default function InvoiceCard({ item, onEdit }: Props) {
  return (
    <Card style={styles.card}>
      <Card.Title title="Invoice" />
      <Card.Content>
        <Text>Qty: {item.qty}</Text>
        <Text>Price: {item.price}</Text>
        <Text>Discount %: {item.discountPerc}</Text>
        <Text>Discount: {item.discount}</Text>
        <Text>Tax %: {item.taxPerc}</Text>
        <Text>Tax: {item.tax}</Text>
        <Text style={styles.total}>Total: {item.total}</Text>
      </Card.Content>
      <Card.Actions>
        <Button mode="contained-tonal" onPress={onEdit}>
          Edit
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: 16,
  },
  total: {
    marginTop: 8,
    fontWeight: "700",
  },
});
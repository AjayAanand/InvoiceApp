export interface InvoiceFormType {
  name: string; 
  qty: number;
  price: number;
  discountPerc: number;
  discount: number;
  taxPerc: number;
  tax: number;
  total: number;

  t_discountPerc: number;
  t_discount: number;
  t_taxPerc: number;
  t_tax: number;
}

export const emptyForm = (): InvoiceFormType => ({
  name: "", 
  qty: 0,
  price: 0,
  discountPerc: 0,
  discount: 0,
  taxPerc: 0,
  tax: 0,
  total: 0,
  t_discountPerc: 0,
  t_discount: 0,
  t_taxPerc: 0,
  t_tax: 0,
});

export const round2 = (v: number) =>
  Math.round((v + Number.EPSILON) * 100) / 100;

export const recalcForm = (f: InvoiceFormType): InvoiceFormType => {
  let s = { ...f };

  const qty = s.qty || 0;
  const price = s.price || 0;
  const subtotal = qty * price;

  if (s.t_discountPerc >= s.t_discount) {
    s.discount = round2((subtotal * s.discountPerc) / 100);
  } else {
    s.discountPerc = subtotal ? round2((s.discount / subtotal) * 100) : 0;
  }

  const taxable = subtotal - s.discount;

  if (s.t_taxPerc >= s.t_tax) {
    s.tax = round2((taxable * s.taxPerc) / 100);
  } else {
    s.taxPerc = taxable ? round2((s.tax / taxable) * 100) : 0;
  }

  s.total = round2(subtotal - s.discount + s.tax);

  return s;
};

export const calcSnapshot = (f: InvoiceFormType): InvoiceFormType =>
  recalcForm(f);
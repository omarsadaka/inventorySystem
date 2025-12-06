export const formatCurrency = (n: number) =>
  n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const generateInvoiceNumber = (id: number) =>
  `INV-${String(id).padStart(5, "0")}`;
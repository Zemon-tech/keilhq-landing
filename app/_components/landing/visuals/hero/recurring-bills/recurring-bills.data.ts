export type RblBill = {
  name: string;
  vendor: string;
  freq: "Monthly" | "Yearly";
  due: string;
  amount: string;
};

/* Existing recurring bills, listed by next payment date. */
export const RBL_BILLS: RblBill[] = [
  { name: "Office rent", vendor: "Sharma Estates", freq: "Monthly", due: "1 May", amount: "\u20b945,000" },
  { name: "Team email", vendor: "Mailbase", freq: "Monthly", due: "5 May", amount: "\u20b93,600" },
  { name: "Cloud hosting", vendor: "Nimbus Cloud", freq: "Monthly", due: "20 May", amount: "\u20b98,400" },
  { name: "Domain renewal", vendor: "Namekart", freq: "Yearly", due: "12 Nov", amount: "\u20b91,499" },
];

/* The bill that gets added in the loop. */
export const RBL_NEW: RblBill = { name: "Design tool", vendor: "Pixelcraft", freq: "Monthly", due: "12 May", amount: "\u20b91,999" };
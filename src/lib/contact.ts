// Contact phone numbers, in display order: primary first, then secondary.
// Every place on the site that shows a phone number reads from this list.
export const PHONE_NUMBERS = [
  { label: "Primary", display: "+91 9745555510", tel: "tel:+919745555510" },
  { label: "Secondary", display: "+91 9276400400", tel: "tel:+919276400400" },
] as const;

export const [PRIMARY_PHONE, SECONDARY_PHONE] = PHONE_NUMBERS;

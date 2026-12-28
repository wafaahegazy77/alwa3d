const priceFormat = new Intl.NumberFormat("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const formatPrice = (value: number) => priceFormat.format(value);

export const formatPrice = (price: number) => {
  if (price >= 10000) {
    return price.toLocaleString("ru-RU") + " ₽";
  } else {
    return price.toString() + " ₽";
  }
};

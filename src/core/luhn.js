export const sanitize = (value) => value.replace(/[\s-]/g, "");

export const formatCardNumber = (value) => {
  const cleaned = sanitize(value);
  return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
};

export const luhnCheck = (cardNumber) => {
  const cleaned = sanitize(cardNumber);

  if (!/^\d+$/.test(cleaned)) return false;
  if (cleaned.length === 0) return false;

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

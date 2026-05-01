import visaIcon from "../assets/icons/visa.svg";
import mastercardIcon from "../assets/icons/mastercard.svg";
import mirIcon from "../assets/icons/mir.svg";
import amexIcon from "../assets/icons/amex.svg";
import discoverIcon from "../assets/icons/discover.svg";

const PATTERNS = [
  {
    id: "mir",
    name: "Mir",
    regex: /^220[0-4]/,
    lengths: [16, 19],
    icon: mirIcon,
  },
  {
    id: "amex",
    name: "American Express",
    regex: /^3[47]/,
    lengths: [15],
    icon: amexIcon,
  },
  {
    id: "visa",
    name: "Visa",
    regex: /^4/,
    lengths: [13, 16, 19],
    icon: visaIcon,
  },
  {
    id: "mastercard",
    name: "Mastercard",
    regex: /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]\d|720))/,
    lengths: [16],
    icon: mastercardIcon,
  },
  {
    id: "discover",
    name: "Discover",
    regex: /^(6011|65|64[4-9])/,
    lengths: [16],
    icon: discoverIcon,
  },
];

export const detectPaymentSystem = (cardNumber) => {
  const cleaned = cardNumber.replace(/[\s-]/g, "");

  for (const system of PATTERNS) {
    if (system.regex.test(cleaned)) {
      return {
        id: system.id,
        name: system.name,
        icon: system.icon,
        isValidLength: system.lengths.includes(cleaned.length),
      };
    }
  }

  return null;
};

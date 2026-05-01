import { sanitize, formatCardNumber, luhnCheck } from "../core/luhn";
import { detectPaymentSystem } from "../core/detector";
import "./widget.css";

export class CardWidget {
  constructor(inputSelector, options = {}) {
    this.input = document.querySelector(inputSelector);
    if (!this.input) throw new Error(`Element ${inputSelector} not found`);

    this.form = this.input.closest("form");

    this.options = {
      submitButtonSelector: 'button[type="submit"]',
      ...options,
    };

    this.submitBtn = this.form
      ? this.form.querySelector(this.options.submitButtonSelector)
      : null;

    this.imageCache = new Map();

    this.init();
  }

  init() {
    this.wrapper = document.createElement("div");
    this.wrapper.className = "card-widget-wrapper";

    this.iconImg = document.createElement("img");
    this.iconImg.className = "card-brand-icon";
    this.iconImg.alt = "Payment System";
    this.iconImg.style.display = "none";

    this.input.parentNode.insertBefore(this.wrapper, this.input);
    this.wrapper.appendChild(this.input);
    this.wrapper.appendChild(this.iconImg);

    this.handleInput = this.handleInput.bind(this);
    this.handleBlur = this.handleBlur.bind(this);

    this.input.addEventListener("input", this.handleInput);
    this.input.addEventListener("blur", this.handleBlur);

    this.setFormValidity(false);
  }

  handleInput(e) {
    const rawValue = e.target.value;
    const sanitized = sanitize(rawValue);

    const formatted = formatCardNumber(sanitized);
    if (e.target.value !== formatted) {
      e.target.value = formatted;
    }

    this.validateAndNotify(sanitized);
  }

  handleBlur() {
    const sanitized = sanitize(this.input.value);
    this.validateAndNotify(sanitized, true);
  }

  validateAndNotify(sanitizedNumber, isBlur = false) {
    const system = detectPaymentSystem(sanitizedNumber);
    const isLuhnValid = luhnCheck(sanitizedNumber);

    const isValid = system && system.isValidLength && isLuhnValid;

    if (system) {
      this.showIcon(system);
    } else {
      this.hideIcon();
    }

    this.input.classList.remove("valid", "invalid");

    if (sanitizedNumber.length > 0) {
      if (isBlur) {
        this.input.classList.add(isValid ? "valid" : "invalid");
      }
    }

    this.setFormValidity(isValid);

    if (this.options.onStatusChange) {
      this.options.onStatusChange({
        number: sanitizedNumber,
        isValid,
        system: system ? { id: system.id, name: system.name } : null,
      });
    }
  }

  showIcon(system) {
    if (this.imageCache.has(system.id)) {
      this.iconImg.src = this.imageCache.get(system.id);
    } else {
      const img = new Image();
      img.src = system.icon;
      img.onload = () => {
        this.imageCache.set(system.id, system.icon);

        if (this.iconImg.dataset.currentSystem === system.id) {
          this.iconImg.src = system.icon;
        }
      };

      this.iconImg.src = system.icon;
      this.imageCache.set(system.id, system.icon);
    }

    this.iconImg.dataset.currentSystem = system.id;
    this.iconImg.title = system.name;

    this.iconImg.style.display = "block";
    this.iconImg.classList.add("visible");
  }

  hideIcon() {
    this.iconImg.style.display = "none";
    this.iconImg.classList.remove("visible");
    this.iconImg.removeAttribute("data-current-system");
  }

  setFormValidity(isValid) {
    if (this.submitBtn) {
      this.submitBtn.disabled = !isValid;

      if (!isValid) {
        this.submitBtn.title = "Введите корректный номер карты";
        this.submitBtn.style.opacity = "0.6";
        this.submitBtn.style.cursor = "not-allowed";
      } else {
        this.submitBtn.title = "";
        this.submitBtn.style.opacity = "1";
        this.submitBtn.style.cursor = "pointer";
      }
    }

    if (this.form) {
      this.form.dataset.cardValid = isValid;
    }
  }

  getState() {
    const sanitized = sanitize(this.input.value);
    return {
      number: sanitized,
      isValid: luhnCheck(sanitized),
      system: detectPaymentSystem(sanitized),
    };
  }

  destroy() {
    this.input.removeEventListener("input", this.handleInput);
    this.input.removeEventListener("blur", this.handleBlur);
    if (this.wrapper && this.wrapper.parentNode) {
      this.wrapper.parentNode.insertBefore(this.input, this.wrapper);
      this.wrapper.remove();
    }
  }
}

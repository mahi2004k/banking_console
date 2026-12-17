
export function validateCustomer(name, email, phone) {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Customer name is required.";
  } else if (name.trim().length < 3) {
    errors.name = "Name must have at least 3 characters.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phonePattern = /^[6-9]\d{9}$/;

  if (!phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!phonePattern.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  return errors;
}

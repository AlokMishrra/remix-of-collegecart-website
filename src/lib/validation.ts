/**
 * Validation utilities for Indian documents and phone numbers
 */

/**
 * Validates Indian phone number (10 digits, starting with 6-9)
 */
export const validateIndianPhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Validates Aadhaar number (12 digits)
 */
export const validateAadhaar = (aadhaar: string): boolean => {
  const aadhaarRegex = /^\d{12}$/;
  return aadhaarRegex.test(aadhaar);
};

/**
 * Validates PAN number (format: ABCDE1234F)
 */
export const validatePAN = (pan: string): boolean => {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan.toUpperCase());
};

/**
 * Validates email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Formats phone number for display (adds spaces)
 */
export const formatPhoneNumber = (phone: string): string => {
  if (phone.length === 10) {
    return `${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return phone;
};

/**
 * Formats Aadhaar number for display (adds spaces)
 */
export const formatAadhaar = (aadhaar: string): string => {
  if (aadhaar.length === 12) {
    return `${aadhaar.slice(0, 4)} ${aadhaar.slice(4, 8)} ${aadhaar.slice(8)}`;
  }
  return aadhaar;
};

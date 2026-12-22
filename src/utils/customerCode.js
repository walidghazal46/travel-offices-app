export function generateCustomerRequestCode() {
  return `REQ-${crypto.randomUUID().replace(/-/g, '').toUpperCase()}`;
}

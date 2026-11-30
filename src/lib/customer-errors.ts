export const DEVELOPER_EMAIL = "support.center@egreedtech.org";
export const CUSTOMER_ERROR_MESSAGE = `Please try again or contact the developer at ${DEVELOPER_EMAIL} to enable the required permission.`;

// Only deliberately public messages may cross the function boundary.
export class CustomerError extends Error {}

export function customerErrorMessage(error: unknown): string {
  return error instanceof CustomerError ? error.message : CUSTOMER_ERROR_MESSAGE;
}
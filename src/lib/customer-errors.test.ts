import { describe, expect, it } from "vitest";
import { CUSTOMER_ERROR_MESSAGE, CustomerError, customerErrorMessage } from "./customer-errors";

describe("customer error privacy", () => {
  it.each([
    new Error("Missing SUPABASE_SERVICE_ROLE_KEY"),
    new Error("permission denied for table orders"),
    { message: "secret configuration and stack trace" },
    "database token failure",
  ])("never exposes unexpected technical details", (error) => {
    expect(customerErrorMessage(error)).toBe(CUSTOMER_ERROR_MESSAGE);
    expect(customerErrorMessage(error)).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
  });
  it("preserves deliberately public basket validation", () => {
    expect(customerErrorMessage(new CustomerError("An item in your basket is no longer available"))).toBe("An item in your basket is no longer available");
  });
});
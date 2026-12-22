import assert from "node:assert/strict";
import test from "node:test";
import {
  CONTACT_LIMITS,
  sanitizeHeaderValue,
  validateContactPayload,
} from "../src/lib/contact.ts";

const validPayload = {
  name: "  Jane Doe  ",
  email: "  Contact@Example.COM ",
  message: "  Hello  ",
};

test("a valid message is normalized", () => {
  const result = validateContactPayload(validPayload);

  assert.deepEqual(result, {
    status: "valid",
    values: {
      name: "Jane Doe",
      email: "contact@example.com",
      message: "Hello",
    },
  });
});

test("the honeypot is detected before the other fields", () => {
  assert.deepEqual(validateContactPayload({ website: "spam" }), {
    status: "honeypot",
  });
});

test("a non-object payload is malformed", () => {
  assert.deepEqual(validateContactPayload(null), { status: "malformed" });
  assert.deepEqual(validateContactPayload("text"), { status: "malformed" });
});

test("empty fields are reported as missing", () => {
  assert.deepEqual(
    validateContactPayload({ ...validPayload, message: "   " }),
    { status: "missing" }
  );
});

test("an invalid e-mail or an overlong field is rejected", () => {
  assert.equal(
    validateContactPayload({ ...validPayload, email: "not-an-email" }).status,
    "invalid"
  );
  assert.equal(
    validateContactPayload({
      ...validPayload,
      name: "a".repeat(CONTACT_LIMITS.name + 1),
    }).status,
    "invalid"
  );
});

test("sanitizeHeaderValue neutralizes header injection", () => {
  assert.equal(sanitizeHeaderValue("Name\r\nBcc: x@y.z"), "Name Bcc: x@y.z");
});

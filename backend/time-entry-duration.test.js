const test = require("node:test");
const assert = require("node:assert/strict");
const { getTimeEntryDurationError } = require("./time-entry-duration");

// Test cases for getTimeEntryDurationError function
test("accepts a shift of exactly 24 hours", () => {
  const clockIn = new Date("2026-12-02T06:00:00Z");
  const clockOut = new Date("2026-12-03T06:00:00Z");

  assert.strictEqual(getTimeEntryDurationError(clockIn, clockOut), null);
});

// Test case for a shift exceeding 24 hours
test("rejects a shift of 24 hours and 1 minute", () => {
  const clockIn = new Date("2026-12-02T06:00:00Z");
  const clockOut = new Date("2026-12-03T06:01:00Z");

  assert.strictEqual(
    getTimeEntryDurationError(clockIn, clockOut),
    "A time entry cannot exceed 24 hours",
  );
});

// Test case for a shift with clock-out before clock-in
test("rejects a shift when clock-in and clock-out are identical", () => {
  const time = new Date("2026-12-02T06:00:00Z");

  assert.strictEqual(
    getTimeEntryDurationError(time, time),
    "Clock-out must be after clock-in",
  );
});

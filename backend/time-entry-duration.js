function getTimeEntryDurationError(clockInDate, clockOutDate) {
  const durationMilliseconds = clockOutDate.getTime() - clockInDate.getTime();
  const maximumDurationMilliseconds = 24 * 60 * 60 * 1000;

  if (durationMilliseconds <= 0) {
    return "Clock-out must be after clock-in";
  }

  if (durationMilliseconds > maximumDurationMilliseconds) {
    return "A time entry cannot exceed 24 hours";
  }

  return null;
}

module.exports = { getTimeEntryDurationError };

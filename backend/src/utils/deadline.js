/**
 * Returns true if a job or interview deadline has passed.
 * Date-only deadlines (stored at UTC midnight) remain valid through 23:59:59.999 UTC of that day.
 */
export function isDeadlineExpired(deadline, now = new Date()) {
  if (!deadline) return false;
  const end = new Date(deadline);
  if (Number.isNaN(end.getTime())) return false;

  if (
    end.getUTCHours() === 0 &&
    end.getUTCMinutes() === 0 &&
    end.getUTCSeconds() === 0 &&
    end.getUTCMilliseconds() === 0
  ) {
    end.setUTCHours(23, 59, 59, 999);
  }

  return now.getTime() > end.getTime();
}

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isValidEventTime = (startDate: string, endDate: string): boolean => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return end > start;
};

export const validateEventData = (event: {
  title: string;
  startDate: string;
  endDate: string;
}): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!event.title || event.title.trim() === '') {
    errors.push('Title is required');
  }

  if (event.title && event.title.length > 200) {
    errors.push('Title must be less than 200 characters');
  }

  if (!isValidEventTime(event.startDate, event.endDate)) {
    errors.push('End time must be after start time');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

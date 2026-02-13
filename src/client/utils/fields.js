// ServiceNow Field Extraction Utilities
// Always use with sysparm_display_value=all for guaranteed field structure

export const display = (field) => {
  if (typeof field === 'string' || typeof field === 'number') {
    return field;
  }
  return field?.display_value || '';
};

export const value = (field) => {
  if (typeof field === 'string' || typeof field === 'number') {
    return field;
  }
  return field?.value || '';
};

// Utility for safely extracting numeric values
export const numericValue = (field, defaultValue = 0) => {
  const val = value(field);
  const parsed = parseInt(val, 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

// Utility for safely extracting boolean values
export const booleanValue = (field, defaultValue = false) => {
  const val = value(field);
  if (typeof val === 'boolean') return val;
  return val === 'true' || val === '1' || defaultValue;
};
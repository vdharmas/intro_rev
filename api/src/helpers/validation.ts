import { badUserInput, conflict } from "./errors.js";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function requiredText(
  value: string,
  fieldName: string,
  maximumLength = 20_000,
): string {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    badUserInput(`${fieldName} is required.`);
  }

  if (normalizedValue.length > maximumLength) {
    badUserInput(`${fieldName} must be ${maximumLength} characters or fewer.`);
  }

  return normalizedValue;
}

export function optionalText(value?: string | null): string | null {
  const normalizedValue = value?.trim();
  return normalizedValue ? normalizedValue : null;
}

export function normalizeSlug(value: string): string {
  const normalizedValue = value.trim().toLowerCase();

  if (!slugPattern.test(normalizedValue)) {
    badUserInput(
      "Slugs must contain lowercase letters, numbers, and single hyphens.",
    );
  }

  return normalizedValue;
}

export function normalizeTextArray(values: string[]): string[] {
  const normalizedValues = values
    .map((value) => value.trim())
    .filter(Boolean);

  if (normalizedValues.length > 50) {
    badUserInput("Lists may contain at most 50 entries.");
  }

  return [...new Set(normalizedValues)];
}

export function optionalHttpUrl(
  value: string | null | undefined,
  fieldName: string,
): string | null {
  const normalizedValue = optionalText(value);

  if (!normalizedValue) {
    return null;
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(normalizedValue);
  } catch {
    badUserInput(`${fieldName} must be a valid URL.`);
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    badUserInput(`${fieldName} must use http or https.`);
  }

  return parsedUrl.toString();
}

export function validateYear(value: number): number {
  if (!Number.isInteger(value) || value < 2000 || value > 2100) {
    badUserInput("Year must be an integer between 2000 and 2100.");
  }

  return value;
}

export function validateEmail(value: string): string {
  const normalizedValue = value.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedValue)) {
    badUserInput("Enter a valid email address.");
  }

  return normalizedValue;
}

export function validateExpectedTimestamp(
  expectedUpdatedAt: string,
  actualUpdatedAt: Date,
): void {
  const expectedTime = new Date(expectedUpdatedAt).getTime();

  if (
    Number.isNaN(expectedTime) ||
    Math.abs(expectedTime - actualUpdatedAt.getTime()) > 1000
  ) {
    conflict("This content changed elsewhere. Refresh before saving.");
  }
}

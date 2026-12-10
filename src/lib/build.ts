export const categories = [
  {
    slug: 'engine',
    name: 'Engine',
    description: 'Intake, calibration and the small changes that make the turbo feel more alive.',
  },
  {
    slug: 'drivetrain',
    name: 'Drivetrain',
    description: 'Tactile and mechanical changes around the seven-speed DCT.',
  },
  {
    slug: 'wheels-tyres',
    name: 'Wheels & Tyres',
    description: 'The wheel and tyre package that defines the CLA’s stance and road feel.',
  },
  {
    slug: 'suspension-brakes',
    name: 'Suspension & Brakes',
    description: 'Road-focused changes for balance, confidence and everyday comfort.',
  },
  {
    slug: 'exterior',
    name: 'Exterior',
    description: 'Quiet aero, protection and details that sharpen the original proportions.',
  },
  {
    slug: 'interior',
    name: 'Interior',
    description: 'Useful cabin changes chosen for daily touchpoints and long journeys.',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatLogDate(date: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace(',', '')
    .toUpperCase();
}

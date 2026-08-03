import { Category, RequestFormData, SectionKey } from '@/types';

/**
 * All mocked "AI research" content lives here, in one place.
 * Each section has 2+ variants per category. The first variant is used
 * on initial generation; Regenerate cycles to the next variant.
 * Each variant is a set of bullet points (one per line), interpolated
 * with {name}/{company}/{country} placeholders from the request form.
 */
export const mockTemplates: Record<Category, Record<SectionKey, string[]>> = {
  'Business Leader': {
    background: [
      [
        '{name} is a senior business leader based in {country}, currently serving in a leadership role at {company}.',
        'Career spans more than fifteen years, with a track record of driving growth across multiple markets.',
        'Known for a data-driven approach, balancing rapid execution with long-term planning.',
      ].join('\n'),
      [
        'Widely recognized within {country}\'s business community for consistent, steady leadership.',
        'Has spent over a decade shaping strategy at {company}.',
        'Colleagues describe a leadership style focused on culture as much as on results.',
      ].join('\n'),
    ],
    companyOverview: [
      [
        '{company} is a well-established organization headquartered in {country}.',
        'Operates across several core business lines, with a growing regional footprint.',
        'Under {name}\'s leadership, the company has prioritized innovation and market expansion.',
      ].join('\n'),
      [
        '{company} was founded with a mission to lead its sector in {country}.',
        'Has grown steadily over the past several years, adding new product lines.',
        '{name} has been closely associated with its push into new markets and digital transformation.',
      ].join('\n'),
    ],
    quotes: [
      [
        '"Our success depends on staying close to our customers." — {name}, industry interview.',
        '"We never lose sight of why we started {company}." — {name}, same interview.',
      ].join('\n'),
      [
        '"The next chapter for {company} is about scaling responsibly." — {name}, industry conference.',
        '"Keeping our culture intact matters as much as growth." — {name}, same event.',
      ].join('\n'),
    ],
    news: [
      [
        '{company} announced a new strategic initiative under {name}\'s direction last month.',
        'The initiative aims to strengthen {company}\'s position in {country} and nearby markets.',
      ].join('\n'),
      [
        '{name} was featured in a recent roundup of notable business leaders in {country}.',
        'The feature highlighted {company}\'s recent performance and plans for the year ahead.',
      ].join('\n'),
    ],
  },
  'Government Official': {
    background: [
      [
        '{name} is a government official based in {country}, currently holding a senior position within {company}.',
        'Public career has centered on policy development and cross-agency coordination.',
      ].join('\n'),
      [
        '{name} has served in public office in {country} for a number of years.',
        'Most recently affiliated with {company}.',
        'Observers note a consistent focus on institutional reform and public accountability.',
      ].join('\n'),
    ],
    companyOverview: [
      [
        '{company} is a government body operating in {country}, responsible for a broad set of public functions.',
        'Under {name}\'s involvement, the office has prioritized transparency and modernization.',
      ].join('\n'),
      [
        '{company} plays a central role in public administration in {country}.',
        'In recent years, with {name} closely involved, it has pursued efficiency and public trust initiatives.',
      ].join('\n'),
    ],
    quotes: [
      [
        '"Good governance means listening first and acting with accountability." — {name}, public address.',
      ].join('\n'),
      [
        '"Our priority at {company} is to serve the people of {country} with transparency." — {name}, press briefing.',
        '"Consistency matters as much as intent." — {name}, same briefing.',
      ].join('\n'),
    ],
    news: [
      [
        '{name} announced a new policy initiative through {company} intended to improve public services.',
        'The initiative is expected to affect services across {country}.',
      ].join('\n'),
      [
        '{company} was in the news last month following remarks by {name} on upcoming reforms.',
        'The remarks concerned changes affecting {country} more broadly.',
      ].join('\n'),
    ],
  },
};

function interpolate(template: string, data: RequestFormData): string {
  return template
    .replaceAll('{name}', data.name.trim())
    .replaceAll('{company}', data.company.trim())
    .replaceAll('{country}', data.country.trim());
}

/**
 * Returns the interpolated bullet content (newline-separated) for a given
 * section + variant index, cycling through available variants (used for
 * Regenerate).
 */
export function getSectionContent(
  category: Category,
  section: SectionKey,
  variantIndex: number,
  formData: RequestFormData
): string {
  const variants = mockTemplates[category][section];
  const variant = variants[variantIndex % variants.length];
  return interpolate(variant, formData);
}

export function getVariantCount(category: Category, section: SectionKey): number {
  return mockTemplates[category][section].length;
}

/** Splits a section's stored content into individual bullet lines for display. */
export function toBulletLines(content: string): string[] {
  return content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export const CATEGORY_OPTIONS: Category[] = ['Business Leader', 'Government Official'];

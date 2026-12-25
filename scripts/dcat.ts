// Writes exports/data.json: the catalog in the shape of DCAT-US 3.0, the format data.gov uses.
// https://resources.data.gov/resources/dcat-us3/
import type { Source } from './catalog.ts';
import { ACCESS, USE } from './outputs.ts';

/** Our words for "how often", in the standard's words. */
const FREQUENCY: Record<string, string> = {
  live: 'continual', hourly: 'R/PT1H', daily: 'daily', weekly: 'weekly', monthly: 'monthly', quarterly: 'quarterly',
  yearly: 'annually', occasional: 'irregular', one_time: 'notPlanned', not_stated: 'unknown',
};
const METHOD: Record<Source['checked']['method'], string> = {
  person: 'A person read the pages.', ai_reader: 'An AI assistant read the pages.', automatic_request: 'A program opened the address.',
};

function rights(s: Source): string[] {
  const terms = s.license.basis === 'to_confirm'
    ? 'We could not confirm the reuse terms. Ask the publisher before you republish this data.'
    : `License: ${s.license.name}.`;
  return [
    terms, ...(s.license.note ? [s.license.note] : []),
    `Commercial use: ${USE[s.license.commercial_use].toLowerCase()}.`,
    `Credit${s.credit.required ? ' (required)' : ''}: ${s.credit.text}`,
  ];
}

/**
 * The standard asks for a contact email on every dataset. The catalog holds no publisher emails, and a made-up one
 * would mislead people, so `contactPoint` is left out until the owner of this list chooses an address.
 */
export function dcatDataset(s: Source, email?: string): Record<string, unknown> {
  return {
    '@type': 'Dataset',
    identifier: s.id,
    title: s.name,
    description: `${s.summary} Take care: ${s.care_note}`,
    ...(email ? { contactPoint: { '@type': 'Kind', fn: 'Access to Data (the list, not the publisher)', hasEmail: `mailto:${email}` } } : {}),
    publisher: { '@type': 'Organization', name: s.publisher },
    keyword: s.topics,
    landingPage: { '@type': 'Document', title: s.name, accessURL: s.home_page },
    accrualPeriodicity: FREQUENCY[s.updates] ?? 'unknown',
    accessRights: `Public. ${ACCESS[s.access.kind]}.${s.access.note ? ` ${s.access.note}` : ''}${s.access.sign_up_url ? ` Sign up: ${s.access.sign_up_url}` : ''}`,
    ...(s.license.url && s.license.basis !== 'to_confirm' ? { license: s.license.url } : {}),
    rights: rights(s),
    spatial: s.coverage.places.map((place) => ({ '@type': 'Location', prefLabel: place })),
    distribution: s.data.map((d) => ({
      '@type': 'Distribution', title: d.label, accessURL: d.url, format: d.format, ...(d.note ? { description: d.note } : {}),
    })),
  };
}

export function dcatJson(sources: Source[], email?: string): string {
  const newest = sources.map((s) => s.checked.date).sort().at(-1);
  return `${JSON.stringify({
    '@type': 'Catalog',
    title: 'Access to Data catalog',
    description: 'Open data sources with plain notes on access, license and care. This list links to other publishers. It does not hold their data.',
    publisher: { '@type': 'Organization', name: 'Access to Data' },
    conformsTo: { '@type': 'Standard', title: 'DCAT-US 3.0' },
    language: 'en',
    modified: newest,
    license: 'https://opensource.org/license/mit',
    rights: ['The MIT license covers this list. It does not cover the datasets. Each one keeps its publisher\'s own license.'],
    homepage: { '@type': 'Document', title: 'Access to Data', accessURL: 'https://github.com/dougdevitre/access-to-data' },
    dataset: sources.map((s) => dcatDataset(s, email)),
    // When we last checked each entry. The datasets have no "modified" date, because we do not know it.
    record: sources.map((s) => ({ '@type': 'CatalogRecord', primaryTopic: s.id, modified: s.checked.date, description: [METHOD[s.checked.method]] })),
  }, null, 2)}\n`;
}

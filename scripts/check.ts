// Runs every rule on the catalog and the repo. Exits 1 when something must be fixed.
import { execFileSync } from 'node:child_process';
import { outOfDate } from './build.ts';
import { fileErrors, readEntries, ROOT, ruleReport, schemaErrors } from './catalog.ts';

const entries = readEntries();
const shape = schemaErrors(entries);
// The other rules read fields the schema promises, so they run only on entries with the right shape.
const rules = shape.length ? { errors: [], reminders: [] } : ruleReport(entries);
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
const errors = [...shape, ...rules.errors, ...fileErrors(files)];
if (!shape.length) errors.push(...outOfDate().map((file) => `${file} is out of date: run "npm run build"`));

for (const reminder of rules.reminders) console.log(`Reminder: ${reminder}`);
for (const error of errors) console.error(`Fix: ${error}`);
console.log(`${entries.length} entries checked, ${errors.length} to fix, ${rules.reminders.length} reminder(s).`);
if (errors.length) process.exitCode = 1;

// Runs every rule on the catalog and the repo. Exits 1 when something must be fixed.
import { execFileSync } from 'node:child_process';
import { outOfDate } from './build.ts';
import { fileErrors, readEntries, ROOT, ruleReport, schemaErrors } from './catalog.ts';
import { ideaErrors, ideaSchemaErrors, readIdeas } from './ideas.ts';

const entries = readEntries();
const shape = schemaErrors(entries);
// The other rules read fields the schema promises, so they run only on entries with the right shape.
const rules = shape.length ? { errors: [], reminders: [] } : ruleReport(entries);
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
const ideas = readIdeas();
const ideaShape = ideaSchemaErrors(ideas);
const ideaRules = shape.length || ideaShape.length ? [] : ideaErrors(ideas, entries.map((entry) => entry.source));
const errors = [...shape, ...rules.errors, ...ideaShape, ...ideaRules, ...fileErrors(files)];
// Building reads the pages, so it waits until the ideas and their pages are sound.
if (!shape.length && !ideaShape.length && !ideaRules.length) errors.push(...outOfDate().map((file) => `${file} is out of date: run "npm run build"`));

for (const reminder of rules.reminders) console.log(`Reminder: ${reminder}`);
for (const error of errors) console.error(`Fix: ${error}`);
console.log(`${entries.length} entries and ${ideas.length} ideas checked, ${errors.length} to fix, ${rules.reminders.length} reminder(s).`);
if (errors.length) process.exitCode = 1;

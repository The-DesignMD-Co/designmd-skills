# Severity scale

Shared by every Design Skills package. The same file ships in each skill so a
single installed skill is complete; the copies must stay identical.

## Score each finding on three axes

| Axis | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Reach: who meets it | An edge case or one rare path | A common path or one user group | The main task, or everyone |
| Damage: what it costs | Looks off; no task is slowed | Slows people down, causes a misread, or needs a retry | Blocks the task, loses data, or locks out a group of users |
| Persistence: does it fade | Learned once, then ignored | Comes back on each visit | Every time, with no workaround |

Multiply the three numbers. The product runs from 1 to 27.

| Priority | Product | Meaning |
| --- | --- | --- |
| P0 | 18 to 27, or any Damage 3 on the main task | Fix before shipping |
| P1 | 9 to 17 | Fix in this cycle |
| P2 | 4 to 8 | Schedule it |
| P3 | 1 to 3 | Polish; batch with nearby work |

Two caps keep the scale honest:

- A failed exact rule (a measured threshold, a WCAG criterion) is never lower
  than P2, because it is objectively wrong and cheap to verify.
- A taste finding is never higher than P3 unless it breaks a rule the project
  already wrote down for itself. Then cite that rule.

## Tag the evidence

Every finding carries exactly one tag.

- **observed**: you saw it in a render, a screenshot or a computed value.
  Quote the measurement.
- **inferred**: you read it from source and believe it renders that way, but
  did not confirm. Say what would confirm it.
- **untested**: a risk you could not check (no browser, no dark theme, no
  real data). Name the missing check instead of guessing a result.

Do not upgrade an inferred finding to observed by confidence alone. If every
finding is inferred, say so at the top of the report.

## Order of a findings list

Sort by priority, then by reach. Group repeats of one root cause into a single
finding with a count ("7 of 9 cards") instead of listing each instance.

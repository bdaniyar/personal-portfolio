# Testing, security and quality

## Automated checks

Current Phase 03.1 [verification](phase-03-1/VERIFICATION_RESULTS.md) records review checks against a static file server. [tests.csv](tests.csv) contains one executed local acceptance record for language persistence. It has no unexecuted rows; final production acceptance remains pending. [TC to T mapping](testing/OFFICIAL_TEST_MAPPING.md) preserves the planned coverage.

## Manual user testing

PENDING for Phase 04. Screenshots inspected by the assistant do not count as testing with another person.

## Defects and corrections

The header, control and layout outcomes are recorded in the Phase 03 verification report. The original Phase 03 report remains historical evidence. Historical [Phase 02 findings](implementation/INITIAL_GENERATION_REVIEW.md) remain available.

## HTTPS, input validation, secrets, authentication, failure handling, backup

Hosted HTTPS is pending. The local app has no forms or authentication. It validates stored preferences, uses local assets and approved HTTPS outbound links, and retains Git history. Complete security and dependability review belongs to Phase 04.

# Testing checklist

## Automated tests

Run `python -m unittest discover -s tests -v`.

## Manual acceptance tests

- [ ] App starts on localhost.
- [ ] Each language can be selected and updates the interface.
- [ ] Sample bill populates the form.
- [ ] 180 current units and 140 previous units shows +40 units.
- [ ] Lower current usage shows a decrease.
- [ ] Equal usage shows no change.
- [ ] Zero previous units does not cause division-by-zero.
- [ ] Negative and excessively large values are rejected.
- [ ] Optional due date can be blank.
- [ ] Offline local explanation still displays.
- [ ] After first load, cached app shell reopens offline.
- [ ] Speech button gracefully reports unsupported speech.
- [ ] Native speakers review each translation and dialect.
- [ ] AI response preserves all numbers; compare with deterministic fallback.

## Impact study

Record participant count, language preference, time-to-find-details before and after, and correctness. Obtain informed consent and avoid collecting personal bill identifiers.

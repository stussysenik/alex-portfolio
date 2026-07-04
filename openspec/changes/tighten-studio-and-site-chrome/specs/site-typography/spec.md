# site-typography

## ADDED Requirements

### Requirement: Work titles SHALL render without clipping in live Sanity mode

With content served from Sanity, work titles and artist lines SHALL wrap within their
container at every breakpoint — never clipped at the viewport edge. Steganographic
visual-editing encoding SHALL NOT reach ordinary visitors: published reads outside a
preview session serve clean strings (no zero-width encoding characters).

#### Scenario: Long title on a normal visit

- **WHEN** a visitor (no preview session) views a work whose title is wider than one
  line at their viewport (e.g. "just obliterate" on mobile)
- **THEN** the title wraps onto multiple lines, fully visible, and the rendered string
  contains no zero-width/stega characters

#### Scenario: Click-to-edit survives the fix

- **WHEN** the artist opens the site inside the studio's Preview tab (preview session
  enabled)
- **THEN** clicking a title in the preview still focuses the matching Sanity field

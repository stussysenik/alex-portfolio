# design-devtool

## ADDED Requirements

### Requirement: The ⌘K design devtool SHALL activate only behind the explicit `?devtools` toggle

In every environment (dev and production alike), the design devtool SHALL initialise —
keyboard listener, live style tag, font links, overlays — only when the URL carries the
`devtools` query flag. Without the flag the main page SHALL have no devtool behaviour:
⌘K/Ctrl+K does nothing and no devtool styles are injected.

#### Scenario: Main page without the toggle

- **WHEN** any visitor (including on localhost dev) loads the site without `?devtools`
- **THEN** pressing ⌘K/Ctrl+K opens nothing and the document contains no devtool style
  or font elements

#### Scenario: Explicit toggle

- **WHEN** the page is loaded with `?devtools` in the URL
- **THEN** ⌘K/Ctrl+K toggles the design panel and persisted token tweaks apply, exactly
  as before

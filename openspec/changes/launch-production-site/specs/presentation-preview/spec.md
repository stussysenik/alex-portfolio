# presentation-preview

## ADDED Requirements

### Requirement: Draft edits render live in the Presentation preview
The system SHALL render unpublished (draft) document changes in the Presentation
tool's preview pane as the editor types, without requiring publish, using the
server-side Viewer token for authenticated draft queries.

#### Scenario: Editing a work name updates the preview before publish
- **WHEN** an editor changes a work's `name` field in the Presentation form pane
- **THEN** the preview pane reflects the new name without a publish action
- **AND** the public site continues to serve the last published value

#### Scenario: Token absent degrades to published-only, never crashes
- **WHEN** the site boots without `SANITY_VIEWER_TOKEN`
- **THEN** the site serves published content normally and logs a visual-editing
  warning instead of throwing

### Requirement: Click-to-edit maps preview content to its source field
The system SHALL open the corresponding document field in the form pane when the
editor clicks stega-encoded content in the preview pane.

#### Scenario: Clicking a work title focuses its name field
- **WHEN** the editor clicks a work's title inside the preview pane
- **THEN** the Studio focuses that work document's `name` field

### Requirement: Publish propagates to the public site
The system SHALL serve published changes on the public site via the CDN after the
editor publishes, with no manual cache or deploy step.

#### Scenario: Published edit visible on the site
- **WHEN** the editor publishes a changed work
- **THEN** a refresh of the public site shows the change
- **AND** an unauthenticated CDN query returns the new value

#### Scenario: Reorder propagates
- **WHEN** the editor drag-reorders works and the change is published
- **THEN** the public site lists works in the new `orderRank` order

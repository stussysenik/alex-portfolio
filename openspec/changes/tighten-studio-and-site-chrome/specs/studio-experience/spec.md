# studio-experience

## ADDED Requirements

### Requirement: The studio SHALL open on a Manage room where works are created, edited, and reordered

The studio at `/upload` SHALL present two tools, in this order: **Manage** (structure
tool, the default landing tab) and **Preview** (presentation tool). Manage's content
list SHALL be ordered Works → Site settings → Artist guide, with Works as an orderable
document list supporting create, edit, and drag-to-reorder.

#### Scenario: Artist lands on their catalogue

- **WHEN** the artist opens `/upload` and authenticates
- **THEN** the Manage tab is active and the Works list is the first item, showing every
  work with a create ("+") action and drag-to-reorder handles

#### Scenario: Preview remains one click away

- **WHEN** the artist switches to the Preview tab
- **THEN** the live site renders beside the document pane and clicking text in the
  preview focuses the matching field (click-to-edit)

### Requirement: Work list entries SHALL show the video thumbnail by default

Every work's preview media SHALL be its custom poster when set, otherwise the YouTube
thumbnail derived from its video id — never a generic document icon for a valid work.

#### Scenario: Work without a poster

- **WHEN** a work has a valid YouTube link and no custom poster
- **THEN** its row in the Works list (and any studio document list) shows the YouTube
  thumbnail image

#### Scenario: Work with a poster

- **WHEN** a work has a custom poster uploaded
- **THEN** the poster image is shown, taking precedence over the YouTube thumbnail

### Requirement: Production studio chrome SHALL contain only the intended surfaces

The production studio SHALL NOT expose the Vision (GROQ playground) tool, scheduled
publishing, or tasks surfaces. The Vision tool MAY be present in local development
builds only.

#### Scenario: Artist sees only Manage and Preview

- **WHEN** the production studio loads
- **THEN** the tool navigation shows exactly Manage and Preview, and no tasks or
  scheduling UI is reachable

### Requirement: Singleton documents SHALL NOT be duplicated or deleted from the studio UI

The `guide` and `siteSettings` documents SHALL each exist exactly once: no create
templates offer them (existing behaviour) and their document action menus SHALL NOT
offer Duplicate or Delete.

#### Scenario: Site settings cannot be destroyed

- **WHEN** the artist opens Site settings and its document actions menu
- **THEN** Duplicate and Delete are absent, while Publish remains available

# MAD307 - Assignment 10

## Project Overview

This project is an Angular football player roster application using TheSportsDB API.

Users can:

- View football players.
- View individual player details.
- Add new players.
- Edit existing players.
- Remove players.
- Navigate between pages using Angular routing.
- Save and unsave players.
- View saved players.
- Enable or disable player highlighting.
- Keep manually added players after refreshing the browser.

Assignment 8 introduced built-in pipes, custom pipes, lazy loading, lifecycle hooks, and automatic input focus.

Assignment 9 introduces attribute directives, confirmation dialogs, localStorage, directive composition, and persistent manually added players.

## API

This project uses TheSportsDB API to retrieve football player information.

Documentation:
https://www.thesportsdb.com/api.php

Example request:
https://www.thesportsdb.com/api/v1/json/123/lookup_all_players.php?id=133604

The API returns JSON containing a player array with player names, positions, teams, and images.

## Assignment 8 - Part 1 - Built-in Pipes

Three Angular built-in pipes are used in the Player List Item component.

### UpperCasePipe

Displays player names in uppercase.

Example:

`player().strPlayer | uppercase`

### TitleCasePipe

Formats player positions in title case.

Example:

`player().strPosition | titlecase`

### DatePipe

Formats a date using the mediumDate parameter.

Example:

`today | date:'mediumDate'`

## Assignment 8 - Part 2 - Custom Pipes

Two custom pipes were generated using the Angular CLI.

### PlayerNamePipe

This pipe removes leading and trailing whitespace from player names.

If the input is null, undefined, or empty, it returns "Unknown Player".

### PlayerPositionPipe

This pipe formats player positions and accepts an optional boolean parameter.

The parameter determines whether the position is abbreviated.

Examples:

- Forward becomes FWD.
- Midfielder becomes MID.
- Defender becomes DEF.
- Goalkeeper becomes GK.

The parameter defaults to false.

Example usage:

`player().strPosition | playerPosition:true`

If the input is null, undefined, or empty, the pipe returns "Unknown Position".

### Pipe Chaining

The application chains custom pipes with built-in pipes.

Examples:

`player().strPlayer | playerName | uppercase`

`player().strPosition | playerPosition:true | titlecase`

Both custom pipes use the @Pipe decorator, implement PipeTransform, and retain the default pure behavior.

## Assignment 8 - Part 3 - Lazy Loading

The application uses loadComponent with dynamic import() for route components.

Lazy-loaded routes include:

- Player List
- Player Detail
- Add Player
- Edit Player

The edit route continues to use editGuard.

### Before Lazy Loading - Assignment 7

Initial bundle raw size: 310.59 kB

Estimated transfer size: 81.37 kB

### After Lazy Loading - Assignment 8

Initial bundle raw size: 284.64 kB

Estimated transfer size: 78.15 kB

### Lazy Chunk Files

| Chunk | Raw Size |
|---|---|
| Player Form | 49.31 kB |
| Player List | 4.62 kB |
| Player Detail | 1.77 kB |
| Additional Chunk | 1.26 kB |

### Comparison

The initial bundle decreased from 310.59 kB to 284.64 kB.

Reduction: 25.95 kB

Percentage reduction: approximately 8.4%.

The estimated transfer size decreased from 81.37 kB to 78.15 kB.

Lazy loading reduces the initial bundle because Angular loads route components separately when they are needed.

### Network Tab Verification

Lazy loading was tested using Chrome Developer Tools.

The Network tab showed a dynamically requested JavaScript chunk when navigating to the Player Detail route.

The player-detail component also loaded successfully.

This confirmed that Angular was loading the route dynamically.

## Assignment 8 - Part 4 - Lifecycle Hooks

The Player Detail component implements OnInit and OnDestroy.

### ngOnInit

When a player detail page opens, ngOnInit reads the route ID, looks up the player, and records the opening time using Date.now().

Example:

`[lifecycle] opened: Albert Stuivenberg`

### ngOnDestroy

When the user leaves the detail page, ngOnDestroy calculates the time spent on the page.

The duration is rounded to whole seconds.

Actual console results from Assignment 8:

`[lifecycle] opened: Albert Stuivenberg`

`[lifecycle] closed: Albert Stuivenberg after 52 seconds`

`[lifecycle] opened: Ben White`

`[lifecycle] closed: Ben White after 6 seconds`

### Constructor Experiment

The route ID was temporarily accessed using this.id() inside the constructor.

The value was undefined because Angular had not yet assigned the route input.

In ngOnInit, the route input was available because Angular had initialized the component inputs.

This demonstrates why route input values should be read after Angular initializes them.

The temporary constructor was removed after testing.

### Navigation and Destruction

Navigating away from the Player Detail route causes Angular to destroy the detail component.

This triggers ngOnDestroy and allows the application to log how long the user spent viewing the player.

## Assignment 8 - Going Further

The Player Form uses viewChild to reference the Player Name input.

The component registers afterNextRender in its constructor.

After Angular renders the form, the Player Name input automatically receives focus.

This belongs in afterNextRender instead of ngOnInit because focusing the input requires the DOM element to have been rendered.

The functionality works on both Add Player and Edit Player forms.

## Assignment 9 - Part 1 - Attribute Directive

The Highlight directive was generated using the Angular CLI.

The directive uses the appHighlight attribute selector and changes the background color when the user hovers over an element.

The directive uses:

- Signal inputs.
- Signal-based state.
- Host event bindings.
- Host style bindings.
- A default highlight color.

The mouseenter and mouseleave events update the hovered signal.

The directive is used in the Player List Item and Player Detail components.

## Assignment 9 - Part 2 - Confirmation Directive

The Confirm directive protects the Remove Player button from accidental deletion.

The directive uses the appConfirm attribute selector and accepts a custom confirmation message through a signal input.

When the user clicks the button, a browser confirmation dialog appears.

If the user confirms, the directive emits the confirmed output and removes the player.

If the user cancels, the player remains unchanged.

The existing player service removal method is used.

## Assignment 9 - Part 3 - Saved Players

The SavedService manages saved player IDs using Angular signals.

The service provides:

- A read-only signal containing saved player IDs.
- A toggle method to save or unsave players.
- An isSaved method to check whether a player is saved.

The Player Detail page contains a Save Player or Unsave Player button depending on the player's saved state.

The Saved Players page uses a computed signal to display saved players from the player service.

Each saved player links to their detail page.

Unavailable player IDs are skipped, and a friendly message is displayed when no saved players are available.

The Saved Players route is lazy-loaded using loadComponent.

## User Preference

The PreferencesService manages the user's highlight preference.

The navigation bar contains a button that enables or disables highlighting.

The preference is stored in localStorage and restored when the application reloads.

## localStorage

The application stores saved player IDs, the user's highlight preference, and manually added players in localStorage so they remain available after refreshing the browser. Angular effects automatically update the stored values, and storage operations use try/catch for error handling. Player data retrieved from the API is never stored in localStorage.

The following storage keys are used:

| Key | Purpose |
|---|---|
| playermanager.saved | Saved player IDs |
| playermanager.highlight | Highlight preference |
| playermanager.customPlayers | Manually added players |

## Assignment 9 - Going Further - Directive Composition

The Player List Item component uses hostDirectives to compose the Highlight directive.

The appHighlight input is exposed under the new name highlightColor.

The Player List component passes a custom highlight color through this input.

This allows the component to reuse the directive without directly applying the appHighlight attribute inside its template.

## Assignment 9 - Bonus

Manually added players are stored separately from API players using Angular signals.

A computed signal combines both player collections for display.

Manually added players are stored in localStorage and restored when the application reloads.

Adding, editing, and deleting manually added players updates the stored collection.

API players continue to be retrieved from TheSportsDB API. Changes to API players remain temporary and are reset when the application refreshes.

## Testing

Assignment 8 features:

- Built-in pipes.
- Two custom pipes.
- Custom pipe parameters.
- Pipe chaining.
- Missing-value handling.
- Lazy-loaded routes.
- Route guards.
- Lifecycle hooks.
- Time tracking on player details.
- Automatic input focus.

The Assignment 8 production build completed successfully.

Assignment 9 features to verify:

- Player card highlighting.
- Delete confirmation and cancellation.
- Saving and unsaving players.
- Saved Players navigation.
- Saved player persistence.
- Highlight preference persistence.
- Directive composition.
- Manually added player persistence.
- Persistent editing and deletion of manually added players.
- API player data is not stored in localStorage.

## Running the Application

Install dependencies:

`npm install`

Start the development server:

`ng serve`

Open:

http://localhost:4200

Build the application:

`ng build`

## Version

0.9.0

## Angular Material

Primary colour: #EF0107

I chose Arsenal red because it represents Arsenal Football Club
and fits the football player roster application's theme.

The application uses a custom Material 3 colour palette,
Roboto typography, and automatic light and dark mode.

### Material Components

| Component | Location |
|---|---|
| Material Card (mat-card) | Player list item |
| Material Button (matButton) | Player actions and Add/Edit form |
| Material Icon (mat-icon) | View, edit and remove player actions |
| Material Progress Spinner (mat-spinner) | Player list loading state |
| Material List (mat-nav-list) | Saved Players page |

### Pagination

The application uses client-side pagination with Angular Material's
mat-paginator because TheSportsDB API returns the entire player roster
in a single request.

Angular signals track the current page index and page size.
A computed signal uses slice() to display the appropriate players.

Users can select 5, 10, or 20 players per page.
The paginator displays the total number of available players.

When a player is removed, the page index is adjusted if necessary
to prevent displaying an empty page.

## Responsive Navigation

The application uses Angular Material Toolbar and Sidenav
for responsive navigation.

BreakpointObserver and Breakpoints.Handset detect mobile
screen sizes, while toSignal converts the result into
a reactive signal.

Desktop users see navigation links in the toolbar.
Mobile users access the same links through a hamburger
menu. Selecting a navigation link closes the sidenav.

### Desktop View

![Desktop Navigation](screenshots/desktop-navigation.png)

### Mobile View

![Mobile Navigation](screenshots/mobile-navigation.png)

## Bonus: Player Search Autocomplete

The application uses Angular Material Autocomplete
to retrieve player suggestions from TheSportsDB API.

Search input is debounced by 300 milliseconds, and
requests require at least two characters.

Angular httpResource cancels outdated requests when
the debounced search term changes, preventing older
responses from replacing newer results.

Selecting a suggestion opens the player's details
page and clears the search field.

### Network Request Cancellation

![Request Cancellation](screenshots/autocomplete-cancellation.png)
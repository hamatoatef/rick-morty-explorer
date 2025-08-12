# E2E Testing with Playwright

This directory contains end-to-end tests for the Rick and Morty Character Explorer application using Playwright.

## Test Coverage

The smoke test suite covers the main happy path scenarios:

1. **Page Loading**: Verifies the main page loads and displays characters
2. **Search Functionality**: Tests character search by name
3. **Filtering**: Tests status and favorites filtering
4. **Favorites**: Tests adding/removing favorites from list and detail views
5. **Navigation**: Tests navigation to character detail pages
6. **Sorting**: Tests character name sorting
7. **Filter Management**: Tests clearing filters

## Running Tests

### Prerequisites

Make sure you have the required system dependencies installed:

```bash
sudo npx playwright install-deps
```

### Test Commands

```bash
# Run all tests in headless mode
npm run test:e2e

# Run tests with UI mode (interactive)
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed

# Run tests in debug mode
npm run test:e2e:debug
```

### Running Specific Tests

```bash
# Run a specific test file
npx playwright test smoke.spec.ts

# Run a specific test
npx playwright test -g "should load the main page"

# Run tests in a specific browser
npx playwright test --project=chromium
```

## Test Structure

### Smoke Test (`smoke.spec.ts`)

Contains comprehensive tests covering the main user workflows:

- **Page Loading**: Verifies initial page load and character display
- **Search**: Tests real-time search functionality
- **Filtering**: Tests status and favorites filters
- **Favorites**: Tests optimistic UI for favorite toggles
- **Navigation**: Tests character detail page navigation
- **Sorting**: Tests name sorting functionality
- **Filter Management**: Tests clearing and resetting filters

### Test Helpers (`helpers.ts`)

Common utility functions for tests:

- `waitForCharactersToLoad()`: Waits for characters to load
- `addCharacterToFavorites()`: Adds a character to favorites
- `searchForCharacter()`: Performs character search
- `filterByStatus()`: Applies status filter
- `navigateToCharacterDetail()`: Navigates to character detail page

## Test Data Attributes

The tests use the following `data-testid` attributes:

- `data-testid="character-card"`: Character card container
- `data-testid="favorite-button"`: Favorite toggle button

## Configuration

The Playwright configuration (`playwright.config.ts`) includes:

- **Multiple Browsers**: Chrome, Firefox, Safari, and mobile browsers
- **Auto-start Server**: Automatically starts the dev server before tests
- **Screenshots/Videos**: Captures on test failure
- **Traces**: Records traces for debugging
- **Retries**: Automatic retries on CI

## CI/CD Integration

The tests are configured to run in CI environments with:

- Reduced parallelism on CI
- Automatic retries on failure
- Screenshot and video capture on failure
- Proper timeout handling

## Debugging

### View Test Results

```bash
# Open test results in browser
npx playwright show-report
```

### Debug Mode

```bash
# Run in debug mode with step-by-step execution
npm run test:e2e:debug
```

### UI Mode

```bash
# Run with interactive UI
npm run test:e2e:ui
```

## Best Practices

1. **Wait for Elements**: Always wait for elements to be visible before interacting
2. **Use Test IDs**: Use `data-testid` attributes for reliable element selection
3. **Handle Async**: Account for optimistic UI updates and loading states
4. **Isolate Tests**: Each test should be independent and not rely on others
5. **Meaningful Assertions**: Test user-visible behavior, not implementation details

## Troubleshooting

### Common Issues

1. **Tests Failing on CI**: Check if system dependencies are installed
2. **Timeout Errors**: Increase timeout values for slow operations
3. **Element Not Found**: Verify `data-testid` attributes are present
4. **Flaky Tests**: Add proper waits and retry logic

### Debug Commands

```bash
# Install system dependencies
sudo npx playwright install-deps

# Update browsers
npx playwright install

# Check browser installation
npx playwright --version
``` 
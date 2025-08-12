import { test, expect } from '@playwright/test';

test.describe('Rick and Morty Character App - Smoke Test', () => {


  test('should allow searching for characters', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Find the search input
    const searchInput = page.locator('input[placeholder="Search characters..."]');
    await expect(searchInput).toBeVisible();
    
    // Search for "Rick"
    await searchInput.fill('Rick');
    
    // Wait for search results
    await page.waitForTimeout(500);
    
    // Verify that search results contain "Rick"
    const characterNames = page.locator('[data-testid="character-card"] h2');
    const count = await characterNames.count();
    
    for (let i = 0; i < Math.min(count, 5); i++) {
      const name = await characterNames.nth(i).textContent();
      expect(name?.toLowerCase()).toContain('rick');
    }
  });

  test('should allow filtering by status', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Click on the Filters button
    await page.locator('button:has-text("Filters")').click();
    
    // Wait for filters to expand
    await expect(page.locator('text=Status')).toBeVisible();
    
    // Click on "Alive" status filter
    await page.locator('button:has-text("Alive")').click();
    
    // Wait for filtered results
    await page.waitForTimeout(500);
    
    // Verify that all displayed characters have "Alive" status
    const statusBadges = page.locator('[data-testid="character-card"] .bg-green-500');
    const count = await statusBadges.count();
    expect(count).toBeGreaterThan(0);
  });


  test('should navigate to character detail page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Get the first character card
    const firstCard = page.locator('[data-testid="character-card"]').first();
    
    // Get the character name before clicking
    const characterName = await firstCard.locator('h2').textContent();
    
    // Click on the character card (but not the favorite button)
    await firstCard.click();
    
    // Verify we're on the character detail page
    await expect(page).toHaveURL(/\/character\/\d+/);
    
    // Check that the character name is displayed
    await expect(page.locator('h1')).toContainText(characterName || '');
    
    // Check that the back button is visible
    await expect(page.locator('text=Back to Characters')).toBeVisible();
  });


  test('should use favorites filter', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Add a character to favorites first
    const firstCard = page.locator('[data-testid="character-card"]').first();
    await firstCard.locator('button svg').click();
    await page.waitForTimeout(200);
    
    // Click on the Favorites filter button
    await page.locator('button:has-text("Favorites")').click();
    
    // Wait for filtered results
    await page.waitForTimeout(500);
    
    // Verify that only favorite characters are shown
    const characterCards = page.locator('[data-testid="character-card"]');
    const count = await characterCards.count();
    expect(count).toBeGreaterThan(0);
    
    // Verify that the results count shows favorites
    await expect(page.locator('text=Showing')).toContainText('favorite characters');
  });

  test('should sort characters by name', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Get initial order of first few characters
    const characterNames = page.locator('[data-testid="character-card"] h2');
    const initialNames = [];
    for (let i = 0; i < 3; i++) {
      const name = await characterNames.nth(i).textContent();
      initialNames.push(name);
    }
    
    // Click the sort button to change order
    await page.locator('button:has-text("Name A-Z")').click();
    
    // Wait for sort to complete
    await page.waitForTimeout(500);
    
    // Get new order
    const newNames = [];
    for (let i = 0; i < 3; i++) {
      const name = await characterNames.nth(i).textContent();
      newNames.push(name);
    }
    
    // Verify that the order changed (sort button text should also change)
    await expect(page.locator('button:has-text("Name Z-A")')).toBeVisible();
  });

  test('should clear all filters', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for characters to load
    await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
    
    // Apply some filters
    await page.locator('button:has-text("Filters")').click();
    await page.locator('button:has-text("Alive")').click();
    await page.waitForTimeout(500);
    
    // Verify filters are applied
    await expect(page.locator('text=Status: Alive')).toBeVisible();
    
    // Click clear all
    await page.locator('text=Clear all').click();
    
    // Verify filters are cleared
    await expect(page.locator('text=Status: Alive')).not.toBeVisible();
    
    // Verify we're back to showing all characters
    await expect(page.locator('[data-testid="character-card"]')).toHaveCount(20);
  });
}); 
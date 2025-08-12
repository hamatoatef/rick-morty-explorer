import { Page, expect } from '@playwright/test';

export async function waitForCharactersToLoad(page: Page) {
  // Wait for the page to load
  await page.waitForLoadState('networkidle');
  
  // Wait for characters to load
  await expect(page.locator('[data-testid="character-card"]').first()).toBeVisible({ timeout: 10000 });
}

export async function addCharacterToFavorites(page: Page, characterIndex = 0) {
  const characterCard = page.locator('[data-testid="character-card"]').nth(characterIndex);
  const favoriteButton = characterCard.locator('[data-testid="favorite-button"]');
  
  await favoriteButton.click();
  
  // Wait for optimistic update
  await page.waitForTimeout(200);
  
  // Verify the heart is now filled
  await expect(favoriteButton.locator('svg path')).toHaveAttribute('fill', 'currentColor');
}

export async function searchForCharacter(page: Page, searchTerm: string) {
  const searchInput = page.locator('input[placeholder="Search characters..."]');
  await searchInput.fill(searchTerm);
  
  // Wait for search results
  await page.waitForTimeout(500);
}

export async function filterByStatus(page: Page, status: string) {
  // Click on the Filters button
  await page.locator('button:has-text("Filters")').click();
  
  // Wait for filters to expand
  await expect(page.locator('text=Status')).toBeVisible();
  
  // Click on the status filter
  await page.locator(`button:has-text("${status}")`).click();
  
  // Wait for filtered results
  await page.waitForTimeout(500);
}

export async function navigateToCharacterDetail(page: Page, characterIndex = 0) {
  const characterCard = page.locator('[data-testid="character-card"]').nth(characterIndex);
  
  // Get character name before clicking
  const characterName = await characterCard.locator('h2').textContent();
  
  // Click on the character card
  await characterCard.click();
  
  // Verify we're on the character detail page
  await expect(page).toHaveURL(/\/character\/\d+/);
  
  return characterName;
} 
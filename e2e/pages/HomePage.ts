import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage — http://uitestingplayground.com/home
 *
 * Selector variations demonstrated:
 *   - getByRole('link') + exact name
 *   - getByRole('heading') + level
 *   - getByText with exact: true (strict text match)
 *   - CSS descendant selector (div h3)
 *   - Locator filter with hasText
 *   - .nth() / .first() / .last()
 *   - Chained locator (parent.locator(child))
 */
export class HomePage extends BasePage {
  // ── Hero ─────────────────────────────────────────────────────────────────

  /** h1 heading – role selector with level constraint */
  readonly heroHeading: Locator;

  /** Blockquote – CSS tag selector */
  readonly quoteBlock: Locator;

  /** Alert banner – role selector */
  readonly purposeBanner: Locator;

  // ── Cards grid ────────────────────────────────────────────────────────────

  /** All card headings – CSS descendant */
  readonly allCardHeadings: Locator;

  /** "Dynamic ID" card link – getByRole with exact name */
  readonly dynamicIdLink: Locator;

  /** "Sample App" card link – getByRole with exact name */
  readonly sampleAppLink: Locator;

  /** "Shadow DOM" card link – getByRole with exact */
  readonly shadowDomLink: Locator;

  /** "CSS Selectors" card link – getByRole with exact */
  readonly cssSelectorsLink: Locator;

  /** "Select" card link – last card using .last() */
  readonly selectLink: Locator;

  /** First card heading using .first() */
  readonly firstCardHeading: Locator;

  /** Third card heading using .nth(2) */
  readonly thirdCardHeading: Locator;

  /** Card that contains "Sample App" text – filter with hasText */
  readonly sampleAppCard: Locator;

  /** GitHub fork link – getByRole with partial name */
  readonly githubForkLink: Locator;

  constructor(page: Page) {
    super(page, '/home');

    // Role + level – only matches <h1> elements named "UI Test Automation Playground"
    this.heroHeading = page.getByRole('heading', {
      name: 'UI Test Automation Playground',
      level: 1,
    });

    // CSS tag selector
    this.quoteBlock = page.locator('blockquote');

    // ARIA role "alert"
    this.purposeBanner = page.getByRole('alert');

    // CSS descendant – all h3 inside the main container
    this.allCardHeadings = page.locator('div h3');

    // getByRole with exact: true – strict text match
    this.dynamicIdLink = page.getByRole('link', { name: 'Dynamic ID', exact: true });
    this.sampleAppLink = page.getByRole('link', { name: 'Sample App', exact: true });
    this.shadowDomLink = page.getByRole('link', { name: 'Shadow DOM', exact: true });
    this.cssSelectorsLink = page.getByRole('link', { name: 'CSS Selectors', exact: true });

    // .last() – selects the very last link on the page with text "Select"
    this.selectLink = page.getByRole('link', { name: 'Select', exact: true }).last();

    // .first() on a collection of h3 headings
    this.firstCardHeading = page.locator('h3').first();

    // .nth(2) – zero-based, third h3 heading
    this.thirdCardHeading = page.locator('h3').nth(2);

    // Locator filter – finds a <div> that contains "Sample App" text.
    // No ^ anchor: the card's textContent has a leading space before the link
    // text (e.g. " Sample AppDemo application..."), so an anchored match would
    // never resolve.
    this.sampleAppCard = page.locator('div.col-sm').filter({ hasText: /Sample App/ });

    // getByRole with partial name (exact: false is the default)
    this.githubForkLink = page.getByRole('link', { name: 'Fork the website on GitHub' });
  }
}

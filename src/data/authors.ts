/**
 * Who a blog post says wrote it. The posts' front matter keeps the WordPress user name
 * (`author: "bukaznik"`, written by scripts/wp-export); what a reader or a machine sees is the
 * real name from this map: the BlogPosting JSON-LD, the `author` and `article:author` meta tags
 * and the feed's `dc:creator`. To name a new author, add one line to `authorNames`.
 */
export const authorNames: Record<string, string> = {
  sschmid: 'Simon Schmid',
  bukaznik: 'Thomas Buchstaetter',
  dontneeda: 'Donita Pascual',
  marin: 'Marin Jurcic',
  justin: 'Justin Litten',
  stefanmueller: 'Stefan Mueller',
};

/**
 * User names that appear in a post but have no real name yet. They show the user name until a
 * name is added to `authorNames`. tests/authors.test.mjs fails for any other unmapped user name.
 */
export const authorsWithoutName: readonly string[] = [];

/** The name to show for a front-matter user name; the user name itself when it has no entry. */
export function authorName(userName: string): string {
  return Object.hasOwn(authorNames, userName) ? authorNames[userName] : userName;
}

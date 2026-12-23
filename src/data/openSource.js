const githubUser = 'pranavchoudhary-tech'
const mergedQuery = `is:pr is:merged author:${githubUser}`

export const repoPullsUrl = (repo) => `https://github.com/${repo}/pulls?q=${encodeURIComponent(mergedQuery)}`

// Merged PRs in other people's projects, checked 24 Dec 2026.
// To recount, open mergedSearchUrl (below) and read the number at the top.
export const mergedTotal = 29

// biggest first; highlight is the one PR to feature
export const contributions = [
  {
    name: 'Open Build Service',
    org: 'openSUSE',
    repo: 'openSUSE/open-build-service',
    count: 7,
    text: "Interface work on openSUSE's package build platform: worker states on the monitor page, request pages and the dashboard.",
    highlight: { title: 'Show user-specific latest updates after login', url: 'https://github.com/openSUSE/open-build-service/pull/20426' },
  },
  {
    name: 'pandas',
    org: 'pandas-dev',
    repo: 'pandas-dev/pandas',
    count: 6,
    text: "A new %N directive for parsing dates, two indexing bug fixes and documentation for Python's data analysis library.",
    highlight: { title: 'Support %N directive in strptime parsing', url: 'https://github.com/pandas-dev/pandas/pull/65875' },
  },
  {
    name: 'CPython',
    org: 'Python',
    repo: 'python/cpython',
    count: 4,
    text: 'A fix to the curses module and documentation improvements in the Python language itself.',
    highlight: { title: 'Refresh COLORS and COLOR_PAIRS in curses set_term', url: 'https://github.com/python/cpython/pull/155994' },
  },
  {
    name: "Python Developer's Guide",
    org: 'Python',
    repo: 'python/devguide',
    count: 3,
    text: 'Clearer Linux build instructions and contributor documentation.',
  },
  {
    name: 'Biome for VS Code',
    org: 'Biome',
    repo: 'biomejs/biome-vscode',
    count: 2,
    text: 'Formatting for unsaved and untitled files, and a lighter start-up.',
  },
  {
    name: 'Open Food Facts',
    org: 'Open Food Facts',
    repo: 'openfoodfacts/openfoodfacts-server',
    count: 2,
    text: 'Multi-instance Docker deployment and localised app-store badges.',
  },
  {
    name: 'Kubernetes website',
    org: 'Kubernetes',
    repo: 'kubernetes/website',
    count: 1,
    text: 'Fixes to the Kubernetes documentation.',
  },
]

// one PR each, counted in the total but without a card
const otherRepos = [
  'gittuf/gittuf',
  'meshery/meshery',
  'hsf-training/training-center',
  'OneLiteFeatherNET/AntiRedstoneClock-Remastered',
]

// GitHub's search page opens without signing in, github.com/pulls doesn't
const repoFilter = [...contributions.map((c) => c.repo), ...otherRepos].map((repo) => `repo:${repo}`).join(' ')
export const mergedSearchUrl = `https://github.com/search?type=pullrequests&q=${encodeURIComponent(`${mergedQuery} ${repoFilter}`)}`

// for the pull request feed
export const prFeed = [
  { repo: 'python/cpython', number: 155994, title: 'Refresh COLORS and COLOR_PAIRS in curses set_term' },
  { repo: 'pandas-dev/pandas', number: 65875, title: 'Support %N directive in strptime parsing' },
  { repo: 'openSUSE/open-build-service', number: 20426, title: 'Show user-specific latest updates after login' },
  { repo: 'biomejs/biome-vscode', number: 1059, title: 'Support formatting unsaved and untitled files' },
  { repo: 'pandas-dev/pandas', number: 66440, title: 'Preserve sequence name during fancy indexing for Series subclasses' },
  { repo: 'openSUSE/open-build-service', number: 19959, title: 'Show away, dead and down worker states as badges' },
  { repo: 'openfoodfacts/openfoodfacts-server', number: 14271, title: 'Support multi-instance Docker deployment' },
  { repo: 'python/cpython', number: 153561, title: 'Document mode="func_type" in compile()' },
  { repo: 'openSUSE/open-build-service', number: 20166, title: 'Fix incorrect auto-accepted status on the request page' },
  { repo: 'biomejs/biome-vscode', number: 1060, title: 'Lazily start single-file sessions when the editor gets focus' },
  { repo: 'python/devguide', number: 1840, title: 'Add tabs to the Linux build dependencies' },
  { repo: 'kubernetes/website', number: 56545, title: 'Fix duplicate words and grammar in the documentation' },
].map((pr) => ({ ...pr, url: `https://github.com/${pr.repo}/pull/${pr.number}` }))

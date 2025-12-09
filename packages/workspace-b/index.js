export function getTestInfo() {
  return {
    testCase: 'Multiple Installed Versions (npm/pnpm duplication)',
    description: 'Demonstrates nested vulnerable versions missed by --depth=0 scanners'
  }
}

export function formatVersion(version) {
  return `v${version}`
}

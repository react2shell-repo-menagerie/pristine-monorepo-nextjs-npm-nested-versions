# monorepo-nextjs-npm-nested-versions - PRISTINE

This monorepo demonstrates the nested versions scenario with all safe versions.

## Project Type
npm workspaces monorepo with nested versions - root has safe version, workspace has different version

## Test Case #4: Multiple Installed Versions

### The Problem
Security scanners often use `npm ls --depth=0` or similar commands to check dependencies.
This only shows top-level packages in `node_modules/`, missing nested versions in workspace subdirectories.

### Structure
```
node_modules/
├── next@15.5.7/           ← Top-level (found by scanner)
├── react@19.0.0/
├── react-dom@19.0.0/
└── workspace-a/
    └── node_modules/
        ├── next@15.5.7/   ← Nested (MISSED by scanner)
        ├── react@19.0.0/
        └── react-dom@19.0.0/
```

### Variant: pristine

#### Root Dependencies
```json
{
  "nextVersion": "15.5.7",
  "reactVersion": "19.0.0",
  "reactDomVersion": "19.0.0"
}
```

#### Workspace-A Dependencies (nested)
```json
{
  "nextVersion": "15.5.7",
  "reactVersion": "19.0.0",
  "reactDomVersion": "19.0.0"
}
```

### Pristine Variant
All workspaces use safe versions. This demonstrates the expected structure when properly patched.

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

## Workspace Commands

- `npm run dev --workspace=workspace-a` - Run dev server
- `npm run build --workspace=workspace-a` - Build production bundle
- `npm ls --all` - Show all dependencies (including nested)
- `npm ls --depth=0` - Show only top-level (what scanners typically use)

## Why This Test Case Matters

This scenario is particularly dangerous because:

1. **False Sense of Security**: Scanners report no vulnerabilities
2. **Production Impact**: The vulnerable code actually runs in the application
3. **Common in Monorepos**: Many teams use npm workspaces with different version requirements
4. **Easy to Miss**: Developers don't typically inspect nested node_modules directories

The fix-react2shell-next tool must scan ALL installed versions, not just top-level packages.

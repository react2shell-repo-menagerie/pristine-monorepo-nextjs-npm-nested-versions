import { getTestInfo } from '@monorepo/workspace-b'

export default function Home() {
  const testInfo = getTestInfo()

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Test Case #4: Multiple Installed Versions</h1>
      <p style={{ fontSize: '1.2rem', margin: '1rem 0' }}>
        Status: <strong>✅ SAFE</strong>
      </p>

      <div style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '4px', marginTop: '2rem' }}>
        <h2>Scanner Weakness:</h2>
        <p>Scanners using <code>--depth=0</code> only check top-level <code>node_modules/</code></p>
        <p>They MISS nested versions in workspace subdirectories:</p>

        <pre style={{ background: '#fff', padding: '1rem', marginTop: '1rem', overflow: 'auto' }}>
{{
  "node_modules/": {
    "next@15.5.7/": "← Found by scanner (safe)",
    "workspace-a/": {
      "node_modules/": {
        "next@": "15.5.7/"
      }
    }
  }
}}
        </pre>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Workspace Structure:</h2>
        <ul>
          <li><strong>Root</strong>: Next.js 15.5.7 (hoisted to top-level)</li>
          <li><strong>workspace-a</strong>: Next.js 15.5.7 (nested in workspace-a/node_modules/)</li>
          <li><strong>workspace-b</strong>: Shared utility library</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities (should detect nested version)</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#ffe6e6', borderRadius: '4px' }}>
        <h3>Why This Matters:</h3>
        <p>Many security scanners only check top-level dependencies with <code>npm ls --depth=0</code></p>
        <p>This completely misses vulnerable versions installed in workspace subdirectories!</p>
        <p>The vulnerable code still runs, creating a false sense of security.</p>
      </div>
    </main>
  )
}

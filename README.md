# agent-test-kit

Snapshot & regression testing for AI agents. CI-ready, Jest-like API.

```typescript
import { SnapshotTester, RegressionTester } from "agent-test-kit";
const st = new SnapshotTester();
st.capture("greet", { output: "hello" });
st.compare("greet", { output: "hello" }); // { matched: true }
```

MIT

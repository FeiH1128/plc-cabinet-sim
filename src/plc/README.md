# PLC engine (S7-1200 soft PLC, browser)

Contract used by the rest of the app (do not break):

```ts
import { PlcRuntime } from './runtime';
const plc = new PlcRuntime();
plc.loadFiles([{ name: 'Main.xml', text }, { name: 'PLC tags.xml', text }]); // returns diagnostics
plc.writeBit('I0.0', true);       // physical inputs from circuit sim
plc.readBit('Q0.0');              // outputs to circuit sim
plc.start(); plc.stop(); plc.scan(dtMs);
plc.onChange(cb);                 // after each scan
```

Addresses are absolute S7 syntax: `I0.0`, `Q1.1`, `M10.3`, `IW64`, `QW80`, `MW20`, `MD24`, `DB1.DBX0.0`.

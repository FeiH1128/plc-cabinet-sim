/**
 * Comprehensive Node.js self-test for the S7-1200 Soft-PLC engine.
 * Run via: node --experimental-strip-types src/plc/selftest.ts
 */

// Register a minimal Node ESM resolve hook so extensionless TypeScript imports
// (used by Vite + tsconfig moduleResolution:"bundler") work seamlessly under
// `node --experimental-strip-types` without needing @types/node.
const nodeModuleSpecifier = 'node:' + 'module';
const nodeMod = (await import(/* @vite-ignore */ nodeModuleSpecifier)) as {
  registerHooks?: (hooks: {
    resolve: (
      specifier: string,
      context: { parentURL?: string },
      nextResolve: (specifier: string, context: { parentURL?: string }) => unknown
    ) => unknown;
  }) => void;
};

if (typeof nodeMod.registerHooks === 'function') {
  nodeMod.registerHooks({
    resolve(specifier, context, nextResolve) {
      if (
        (specifier.startsWith('./') || specifier.startsWith('../')) &&
        !specifier.endsWith('.ts') &&
        !specifier.endsWith('.json')
      ) {
        const candidate = specifier.endsWith('.js')
          ? `${specifier.slice(0, -3)}.ts`
          : `${specifier}.ts`;
        try {
          return nextResolve(candidate, context);
        } catch {
          // Fall through to default resolution
        }
      }
      return nextResolve(specifier, context);
    },
  });
}

const { PlcRuntime, SAMPLE_SCL_SOURCE, SAMPLE_TIA_FILES } = await import('./index');

let passed = 0;
let failed = 0;

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    failed++;
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
  passed++;
}

function assertEq<T>(actual: T, expected: T, msg: string): void {
  if (actual !== expected) {
    failed++;
    throw new Error(`ASSERTION FAILED: ${msg} (expected ${String(expected)}, got ${String(actual)})`);
  }
  passed++;
}

function runCabinetControlScenario(plc: InstanceType<typeof PlcRuntime>, label: string): void {
  console.log(`\n=== Running Cabinet Control Scenario [${label}] ===`);
  plc.reset();
  plc.start();

  // Healthy NC safety inputs: E-Stop OK, Stop OK, Thermal Relay OK
  plc.writeBit('SB0_EStop', true);
  plc.writeBit('SB2_Stop', true);
  plc.writeBit('FR1_Ok', true);
  plc.writeBit('SB1_Start', false);
  plc.writeBit('SB3_Reset', false);
  plc.writeBit('KM1_Fbk', false);
  plc.writeBit('SA1_Auto', false);
  plc.writeBit('SQ1_Sensor', false);

  plc.scan(20);
  plc.scan(20);

  assertEq(plc.readBit('Sys_Ready'), true, `${label}: Sys_Ready should be ON`);
  assertEq(plc.readBit('Fault_Any'), false, `${label}: Fault_Any should be OFF`);
  assertEq(plc.readBit('KM1_Cmd'), false, `${label}: KM1_Cmd should be OFF`);
  assertEq(plc.readBit('HL1_Run'), false, `${label}: HL1_Run should be OFF`);
  assertEq(plc.readBit('HL2_Fault'), false, `${label}: HL2_Fault should be OFF`);
  assertEq(plc.readBit('HL3_Ready'), true, `${label}: HL3_Ready should be ON`);

  // 1. Normal start (momentary press of SB1_Start) -> KM1_Cmd ON -> KM1_Fbk ON -> HL1_Run ON
  plc.writeBit('SB1_Start', true);
  plc.scan(20);
  plc.writeBit('SB1_Start', false);
  plc.scan(20);

  assertEq(plc.readBit('Motor_Run'), true, `${label}: Motor_Run should latch ON`);
  assertEq(plc.readBit('KM1_Cmd'), true, `${label}: KM1_Cmd should be ON`);
  assertEq(plc.readBit('HL3_Ready'), false, `${label}: HL3_Ready should turn OFF when running`);

  // Simulate contactor closing -> feedback ON
  plc.writeBit('KM1_Fbk', true);
  plc.scan(20);
  assertEq(plc.readBit('HL1_Run'), true, `${label}: HL1_Run should be ON with KM1_Fbk`);

  // Run 6 seconds with healthy feedback -> must NOT timeout
  for (let i = 0; i < 60; i++) plc.scan(100);
  assertEq(plc.readBit('Fault_Timeout'), false, `${label}: No timeout while KM1_Fbk is ON`);
  assertEq(plc.readBit('KM1_Cmd'), true, `${label}: KM1_Cmd remains ON after 6s with feedback`);

  // 2. Auto mode + material sensor -> KA1_Cmd ON
  plc.writeBit('SA1_Auto', true);
  plc.writeBit('SQ1_Sensor', true);
  plc.scan(20);
  assertEq(plc.readBit('KA1_Cmd'), true, `${label}: KA1_Cmd ON when Motor_Run & SA1_Auto & SQ1_Sensor`);
  plc.writeBit('SA1_Auto', false);
  plc.scan(20);
  assertEq(plc.readBit('KA1_Cmd'), false, `${label}: KA1_Cmd OFF when SA1_Auto is OFF`);

  // 3. Normal stop with SB2_Stop (NC button pressed -> FALSE)
  plc.writeBit('SB2_Stop', false);
  plc.scan(20);
  plc.writeBit('SB2_Stop', true);
  plc.writeBit('KM1_Fbk', false);
  plc.scan(20);
  assertEq(plc.readBit('Motor_Run'), false, `${label}: Motor_Run OFF after SB2_Stop`);
  assertEq(plc.readBit('KM1_Cmd'), false, `${label}: KM1_Cmd OFF after SB2_Stop`);
  assertEq(plc.readBit('HL1_Run'), false, `${label}: HL1_Run OFF after KM1_Fbk drops`);
  assertEq(plc.readBit('HL3_Ready'), true, `${label}: HL3_Ready ON after normal stop`);

  // 4. E-Stop cut while running
  plc.writeBit('SB1_Start', true);
  plc.scan(20);
  plc.writeBit('SB1_Start', false);
  plc.writeBit('KM1_Fbk', true);
  plc.scan(20);
  assertEq(plc.readBit('KM1_Cmd'), true, `${label}: Restarted before E-Stop test`);

  plc.writeBit('SB0_EStop', false);
  plc.scan(20);
  plc.writeBit('KM1_Fbk', false);
  plc.scan(20);
  assertEq(plc.readBit('Sys_Ready'), false, `${label}: Sys_Ready OFF on E-Stop`);
  assertEq(plc.readBit('Motor_Run'), false, `${label}: Motor_Run OFF on E-Stop`);
  assertEq(plc.readBit('KM1_Cmd'), false, `${label}: KM1_Cmd OFF on E-Stop`);
  assertEq(plc.readBit('HL3_Ready'), false, `${label}: HL3_Ready OFF on E-Stop`);

  // Release E-Stop: must NOT auto-restart
  plc.writeBit('SB0_EStop', true);
  plc.scan(20);
  assertEq(plc.readBit('Sys_Ready'), true, `${label}: Sys_Ready restored after E-Stop release`);
  assertEq(plc.readBit('KM1_Cmd'), false, `${label}: No auto-restart after E-Stop release`);

  // 5. Feedback-missing 5s timeout -> Fault_Timeout ON & HL2_Fault ON & KM1_Cmd OFF
  plc.writeBit('SB1_Start', true);
  plc.scan(20);
  plc.writeBit('SB1_Start', false);
  plc.writeBit('KM1_Fbk', false); // Missing feedback!

  // Advance 4.5s (45 x 100ms) -> still not timed out
  for (let i = 0; i < 45; i++) plc.scan(100);
  assertEq(plc.readBit('Fault_Timeout'), false, `${label}: No timeout yet at 4.5s`);
  assertEq(plc.readBit('KM1_Cmd'), true, `${label}: KM1_Cmd still trying at 4.5s`);
  const et45 = Number(plc.readValue('"TON_StartTimeout".ET'));
  assert(et45 >= 4500 && et45 < 5000, `${label}: Timer ET should be ~4520ms, got ${et45}`);

  // Advance another 0.6s -> crosses 5.0s threshold + 1 scan to propagate Fault_Any -> Sys_Ready -> KM1_Cmd
  for (let i = 0; i < 7; i++) plc.scan(100);
  assertEq(plc.readBit('Fault_Timeout'), true, `${label}: Fault_Timeout ON after 5s without feedback`);
  assertEq(plc.readBit('Fault_Any'), true, `${label}: Fault_Any ON on timeout`);
  assertEq(plc.readBit('HL2_Fault'), true, `${label}: HL2_Fault ON on timeout`);
  assertEq(plc.readBit('Sys_Ready'), false, `${label}: Sys_Ready OFF on timeout`);
  assertEq(plc.readBit('KM1_Cmd'), false, `${label}: KM1_Cmd OFF on timeout`);
  assertEq(plc.readBit('HL3_Ready'), false, `${label}: HL3_Ready OFF on timeout`);

  // 6. Reset with SB3_Reset
  plc.writeBit('SB3_Reset', true);
  plc.scan(20);
  plc.writeBit('SB3_Reset', false);
  plc.scan(20);
  assertEq(plc.readBit('Fault_Timeout'), false, `${label}: Fault_Timeout cleared by SB3_Reset`);
  assertEq(plc.readBit('Fault_Any'), false, `${label}: Fault_Any cleared by SB3_Reset`);
  assertEq(plc.readBit('HL2_Fault'), false, `${label}: HL2_Fault OFF after reset`);
  assertEq(plc.readBit('Sys_Ready'), true, `${label}: Sys_Ready ON after reset`);
  assertEq(plc.readBit('HL3_Ready'), true, `${label}: HL3_Ready ON after reset`);

  // 7. Thermal overload fault (FR1_Ok = FALSE)
  plc.writeBit('FR1_Ok', false);
  plc.scan(20);
  plc.scan(20);
  assertEq(plc.readBit('Fault_Thermal'), true, `${label}: Fault_Thermal ON when FR1_Ok drops`);
  assertEq(plc.readBit('HL2_Fault'), true, `${label}: HL2_Fault ON on thermal fault`);

  // Reset attempt while FR1_Ok is still FALSE must fail
  plc.writeBit('SB3_Reset', true);
  plc.scan(20);
  plc.scan(20);
  assertEq(plc.readBit('Fault_Thermal'), true, `${label}: Cannot reset Fault_Thermal while FR1_Ok is FALSE`);

  // Restore FR1_Ok then reset
  plc.writeBit('FR1_Ok', true);
  plc.scan(20);
  plc.writeBit('SB3_Reset', false);
  plc.scan(20);
  assertEq(plc.readBit('Fault_Thermal'), false, `${label}: Fault_Thermal cleared once FR1_Ok restored & SB3_Reset pressed`);
  assertEq(plc.readBit('Sys_Ready'), true, `${label}: Sys_Ready restored after thermal reset`);

  console.log(`  [PASS] All checks passed for ${label}`);
}

// =====================================================================
// TEST 1: Load SAMPLE_TIA_FILES (LAD OB1 + PLC_Tags.xml)
// =====================================================================
const plc = new PlcRuntime();
const ladDiags = plc.loadFiles(SAMPLE_TIA_FILES);
assertEq(
  ladDiags.filter((d) => d.severity === 'error').length,
  0,
  `SAMPLE_TIA_FILES should load with 0 errors: ${JSON.stringify(ladDiags)}`
);
assertEq(plc.getTags().length, 18, 'PLC_Tags.xml should load 18 tags');
assertEq(plc.getBlocks().length, 1, 'Main_OB1.xml should load 1 block');
assertEq(plc.getBlocks()[0].language, 'LAD', 'Main OB1 language should be LAD');

runCabinetControlScenario(plc, 'TIA V19 LAD Main_OB1.xml');

// Verify LAD snapshots are populated for live SVG monitor
for (let nw = 1; nw <= 7; nw++) {
  const snap = plc.getNetworkSnapshot('Main', nw);
  assert(snap !== undefined && snap.partStates.size > 0, `LAD Network ${nw} snapshot should be populated`);
}

// =====================================================================
// TEST 2: Load SAMPLE_SCL_SOURCE and verify identical behavior
// =====================================================================
const sclDiags = plc.loadSclSource(SAMPLE_SCL_SOURCE, 'Main.scl');
assertEq(
  sclDiags.filter((d) => d.severity === 'error').length,
  0,
  `SAMPLE_SCL_SOURCE should compile with 0 errors: ${JSON.stringify(sclDiags)}`
);
assertEq(plc.getBlocks()[0].language, 'SCL', 'Main OB1 should now be SCL');
assertEq(plc.getTags().length, 18, 'Tag table should be preserved after loadSclSource');

runCabinetControlScenario(plc, 'SAMPLE_SCL_SOURCE');

// =====================================================================
// TEST 3: Force table, STOP mode, Big-Endian S7 Memory & DB Addressing
// =====================================================================
console.log('\n=== Running Memory, Force Table & Addressing Tests ===');

// Force Q0.0 TRUE even when program drives it FALSE
plc.forceBit('%Q0.0', true);
plc.scan(20);
assertEq(plc.isForced('KM1_Cmd'), true, 'isForced should resolve symbol to forced bit');
assertEq(plc.readBit('KM1_Cmd'), true, 'Forced Q0.0 should override program FALSE');
plc.unforceBit('KM1_Cmd');
plc.scan(20);
assertEq(plc.isForced('Q0.0'), false, 'unforceBit should remove force');
assertEq(plc.readBit('KM1_Cmd'), false, 'Unforced Q0.0 returns to program FALSE');

// Force I0.0 overrides physical writeBit
plc.forceBit('I0.0', true);
plc.writeBit('I0.0', false);
assertEq(plc.readBit('SB1_Start'), true, 'Forced I0.0 overrides writeBit(false)');
plc.clearForces();
assertEq(plc.readBit('SB1_Start'), false, 'clearForces restores underlying writeBit(false)');

// Big-endian S7 MW / MD / DB addressing
plc.writeValue('MW10', 0x1234);
assertEq(plc.readValue('MB10'), 0x12, 'Big-endian MW10 high byte MB10 === 0x12');
assertEq(plc.readValue('MB11'), 0x34, 'Big-endian MW10 low byte MB11 === 0x34');
plc.writeValue('%MD20', -123456);
assertEq(plc.readValue('MD20'), -123456, 'Big-endian signed DINT MD20 roundtrip');
plc.writeBit('DB1.DBX0.3', true);
assertEq(plc.readBit('DB1.DBX0.3'), true, 'DB1.DBX0.3 bit read/write');
plc.writeValue('DB1.DBW2', 2025);
assertEq(plc.readValue('DB1.DBW2'), 2025, 'DB1.DBW2 big-endian word read/write');
plc.writeValue('DB1.DBD4', 99999);
assertEq(plc.readValue('DB1.DBD4'), 99999, 'DB1.DBD4 big-endian dword read/write');

// STOP mode clears outputs and pauses scan
plc.writeBit('SB1_Start', true);
plc.scan(20);
assertEq(plc.readBit('KM1_Cmd'), true, 'KM1_Cmd ON before STOP');
const countBeforeStop = plc.getScanCount();
plc.stop();
assertEq(plc.isRunning(), false, 'PLC should be stopped');
assertEq(plc.readBit('KM1_Cmd'), false, 'STOP mode clears Q outputs');
plc.scan(100);
assertEq(plc.getScanCount(), countBeforeStop, 'scan() is a no-op while stopped');

// =====================================================================
// TEST 4: CSV Tag Table + SimaticML <StructuredText> XML + Advanced SCL
// =====================================================================
console.log('\n=== Running CSV, SimaticML StructuredText & Advanced SCL Tests ===');

const csvAndStPlc = new PlcRuntime();
const csvTags = `Name,Address,DataType,Comment
TriggerIn,%I1.0,Bool,Trigger input
ModeSel,%MW30,Int,Mode selector
ResultOut,%MW32,Int,Computed result
PulseOut,%Q1.0,Bool,Edge pulse
`;

const stXml = `<?xml version="1.0" encoding="utf-8"?>
<Document>
  <SW.Blocks.OB ID="0">
    <AttributeList>
      <Name>Main</Name>
      <Number>1</Number>
      <ProgrammingLanguage>SCL</ProgrammingLanguage>
    </AttributeList>
    <ObjectList>
      <SW.Blocks.CompileUnit ID="1">
        <AttributeList>
          <NetworkSource>
            <StructuredText>
              <Access Scope="GlobalVariable"><Symbol><Component Name="ResultOut"/></Symbol></Access>
              <Blank/><Token Text=":="/><Blank/>
              <Access Scope="GlobalVariable"><Symbol><Component Name="ModeSel"/></Symbol></Access>
              <Blank/><Token Text="*"/><Blank/>
              <Access Scope="LiteralConstant"><Constant><ConstantValue>10</ConstantValue></Constant></Access>
              <Token Text=";"/><NewLine/>
            </StructuredText>
          </NetworkSource>
        </AttributeList>
      </SW.Blocks.CompileUnit>
    </ObjectList>
  </SW.Blocks.OB>
</Document>
`;

const stDiags = csvAndStPlc.loadFiles([
  { name: 'tags.csv', text: csvTags },
  { name: 'Main_ST.xml', text: stXml },
]);
assertEq(stDiags.filter((d) => d.severity === 'error').length, 0, 'CSV + StructuredText XML loads cleanly');
csvAndStPlc.start();
csvAndStPlc.writeValue('ModeSel', 7);
csvAndStPlc.scan(20);
assertEq(csvAndStPlc.readValue('ResultOut'), 70, 'SimaticML <StructuredText> computed ModeSel * 10 = 70');

// Advanced SCL: FC call, CASE, FOR, CTU, R_TRIG, DB
const advScl = `
DATA_BLOCK "ProdDB"
STRUCT
    Sum : Int := 0;
    ModeLabel : Int := 0;
END_STRUCT;
END_DATA_BLOCK

FUNCTION "AddOne" : Int
VAR_INPUT
    x : Int;
END_VAR
BEGIN
    "AddOne" := #x + 1;
END_FUNCTION

ORGANIZATION_BLOCK "Main"
VAR_TEMP
    i : Int;
    acc : Int;
END_VAR
BEGIN
    #acc := 0;
    FOR #i := 1 TO 5 DO
        #acc := #acc + #i;
    END_FOR;
    "ProdDB".Sum := "AddOne"(x := #acc);

    CASE "ModeSel" OF
        1: "ProdDB".ModeLabel := 100;
        2..4: "ProdDB".ModeLabel := 200;
    ELSE
        "ProdDB".ModeLabel := 999;
    END_CASE;

    "RTRIG_1"(CLK := "TriggerIn", Q => "PulseOut");
    "CTU_1"(CU := "TriggerIn", R := FALSE, PV := 3);
END_ORGANIZATION_BLOCK
`;

const advDiags = csvAndStPlc.loadSclSource(advScl, 'Advanced.scl');
assertEq(advDiags.filter((d) => d.severity === 'error').length, 0, `Advanced SCL errors: ${JSON.stringify(advDiags)}`);
csvAndStPlc.writeValue('ModeSel', 3);
csvAndStPlc.writeBit('TriggerIn', true);
csvAndStPlc.scan(20);
assertEq(csvAndStPlc.readValue('"ProdDB".Sum'), 16, 'FOR 1..5 (15) + AddOne(1) === 16');
assertEq(csvAndStPlc.readValue('"ProdDB".ModeLabel'), 200, 'CASE range 2..4 === 200');
assertEq(csvAndStPlc.readBit('PulseOut'), true, 'R_TRIG rising edge Q === TRUE on scan 1');
assertEq(csvAndStPlc.readValue('"CTU_1".CV'), 1, 'CTU CV === 1 on rising edge');
csvAndStPlc.scan(20);
assertEq(csvAndStPlc.readBit('PulseOut'), false, 'R_TRIG Q === FALSE on steady HIGH scan 2');
assertEq(csvAndStPlc.readValue('"CTU_1".CV'), 1, 'CTU CV stays 1 on steady HIGH');

// Bare SCL snippet (without ORGANIZATION_BLOCK wrapper)
const barePlc = new PlcRuntime();
const bareDiags = barePlc.loadSclSource('IF %I0.0 THEN %Q0.0 := TRUE; ELSE %Q0.0 := FALSE; END_IF;');
assertEq(bareDiags.filter((d) => d.severity === 'error').length, 0, 'Bare SCL snippet parses cleanly');
barePlc.start();
barePlc.writeBit('I0.0', true);
barePlc.scan(20);
assertEq(barePlc.readBit('Q0.0'), true, 'Bare SCL sets Q0.0 when I0.0 is TRUE');

console.log(`\nALL PLC SELF-TESTS PASSED! (${passed} assertions passed, ${failed} failed)`);

export {};

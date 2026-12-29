/**
 * Default TIA Portal V19 S7-1200 sample project matching the 3D control cabinet:
 * - PLC_Tags.xml: 18 I/Q/M tags
 * - Main_OB1.xml: 7-network SimaticML LAD OB1
 * - SAMPLE_SCL_SOURCE: equivalent readable TIA SCL OB1 program
 */

const PLC_TAGS_XML = `<?xml version="1.0" encoding="utf-8"?>
<Document>
  <Engineering version="V19" />
  <SW.Tags.PlcTagTable ID="0">
    <AttributeList>
      <Name>Default tag table</Name>
    </AttributeList>
    <ObjectList>
      <SW.Tags.PlcTag ID="1" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.0</LogicalAddress>
          <Name>SB1_Start</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="2" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="3" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动按钮 NO</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="4" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.1</LogicalAddress>
          <Name>SB2_Stop</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="5" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="6" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>停止按钮 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="7" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.2</LogicalAddress>
          <Name>SB0_EStop</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="8" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="9" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>急停按钮 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="10" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.3</LogicalAddress>
          <Name>SA1_Auto</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="11" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="12" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>手自动旋钮</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="13" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.4</LogicalAddress>
          <Name>SB3_Reset</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="14" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="15" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障复位按钮 NO</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="16" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.5</LogicalAddress>
          <Name>KM1_Fbk</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="17" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="18" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KM1 运行反馈</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="19" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.6</LogicalAddress>
          <Name>FR1_Ok</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="20" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="21" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>FR1 热继正常 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="22" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.7</LogicalAddress>
          <Name>SQ1_Sensor</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="23" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="24" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>现场到位传感器</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="25" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.0</LogicalAddress>
          <Name>KM1_Cmd</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="26" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="27" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KM1 接触器线圈</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="28" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.1</LogicalAddress>
          <Name>KA1_Cmd</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="29" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="30" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KA1 中间继电器</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="31" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.2</LogicalAddress>
          <Name>HL1_Run</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="32" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="33" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>运行指示灯(绿)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="34" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.3</LogicalAddress>
          <Name>HL2_Fault</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="35" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="36" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障指示灯(红)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="37" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.4</LogicalAddress>
          <Name>HL3_Ready</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="38" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="39" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>就绪指示灯(黄)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="40" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.0</LogicalAddress>
          <Name>Sys_Ready</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="41" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="42" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>系统就绪</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="43" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.1</LogicalAddress>
          <Name>Motor_Run</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="44" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="45" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>电机运行保持</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="46" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.2</LogicalAddress>
          <Name>Fault_Timeout</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="47" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="48" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动反馈超时故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="49" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.3</LogicalAddress>
          <Name>Fault_Thermal</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="50" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="51" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>热继过载故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="52" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.4</LogicalAddress>
          <Name>Fault_Any</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="53" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="54" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>综合故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
    </ObjectList>
  </SW.Tags.PlcTagTable>
</Document>
`;

const MAIN_OB1_XML = `<?xml version="1.0" encoding="utf-8"?>
<Document>
  <Engineering version="V19" />
  <SW.Blocks.OB ID="0">
    <AttributeList>
      <Interface>
        <Sections xmlns="http://www.siemens.com/automation/Openness/SW/Interface/v5">
          <Section Name="Input">
            <Member Name="Initial_Call" Datatype="Bool" />
          </Section>
          <Section Name="Temp" />
          <Section Name="Constant" />
        </Sections>
      </Interface>
      <MemoryLayout>Optimized</MemoryLayout>
      <Name>Main</Name>
      <Number>1</Number>
      <ProgrammingLanguage>LAD</ProgrammingLanguage>
      <SecondaryType>ProgramCycle</SecondaryType>
    </AttributeList>
    <ObjectList>
      <!-- Network 1: 系统就绪与故障汇总 -->
      <SW.Blocks.CompileUnit ID="1" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <!-- Rung 1a: NOT FR1_Ok -> SCoil Fault_Thermal -->
                <Access Scope="GlobalVariable" UId="11"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="12"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Part Name="Contact" UId="13"><Negated Name="operand" /></Part>
                <Part Name="SCoil" UId="14" />

                <!-- Rung 1b: Fault_Timeout OR Fault_Thermal -> Coil Fault_Any -->
                <Access Scope="GlobalVariable" UId="21"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="22"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="23"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Part Name="Contact" UId="24" />
                <Part Name="Contact" UId="25" />
                <Part Name="O" UId="26"><TemplateValue Name="Card" Type="Cardinality">2</TemplateValue></Part>
                <Part Name="Coil" UId="27" />

                <!-- Rung 1c: SB0_EStop AND FR1_Ok AND NOT Fault_Any -> Coil Sys_Ready -->
                <Access Scope="GlobalVariable" UId="31"><Symbol><Component Name="SB0_EStop" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="32"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="33"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="34"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Part Name="Contact" UId="35" />
                <Part Name="Contact" UId="36" />
                <Part Name="Contact" UId="37"><Negated Name="operand" /></Part>
                <Part Name="Coil" UId="38" />
              </Parts>
              <Wires>
                <!-- Rung 1a -->
                <Wire UId="101"><Powerrail /><NameCon UId="13" Name="in" /></Wire>
                <Wire UId="102"><IdentCon UId="11" /><NameCon UId="13" Name="operand" /></Wire>
                <Wire UId="103"><NameCon UId="13" Name="out" /><NameCon UId="14" Name="in" /></Wire>
                <Wire UId="104"><IdentCon UId="12" /><NameCon UId="14" Name="operand" /></Wire>

                <!-- Rung 1b -->
                <Wire UId="105"><Powerrail /><NameCon UId="24" Name="in" /><NameCon UId="25" Name="in" /></Wire>
                <Wire UId="106"><IdentCon UId="21" /><NameCon UId="24" Name="operand" /></Wire>
                <Wire UId="107"><IdentCon UId="22" /><NameCon UId="25" Name="operand" /></Wire>
                <Wire UId="108"><NameCon UId="24" Name="out" /><NameCon UId="26" Name="in1" /></Wire>
                <Wire UId="109"><NameCon UId="25" Name="out" /><NameCon UId="26" Name="in2" /></Wire>
                <Wire UId="110"><NameCon UId="26" Name="out" /><NameCon UId="27" Name="in" /></Wire>
                <Wire UId="111"><IdentCon UId="23" /><NameCon UId="27" Name="operand" /></Wire>

                <!-- Rung 1c -->
                <Wire UId="112"><Powerrail /><NameCon UId="35" Name="in" /></Wire>
                <Wire UId="113"><IdentCon UId="31" /><NameCon UId="35" Name="operand" /></Wire>
                <Wire UId="114"><NameCon UId="35" Name="out" /><NameCon UId="36" Name="in" /></Wire>
                <Wire UId="115"><IdentCon UId="32" /><NameCon UId="36" Name="operand" /></Wire>
                <Wire UId="116"><NameCon UId="36" Name="out" /><NameCon UId="37" Name="in" /></Wire>
                <Wire UId="117"><IdentCon UId="33" /><NameCon UId="37" Name="operand" /></Wire>
                <Wire UId="118"><NameCon UId="37" Name="out" /><NameCon UId="38" Name="in" /></Wire>
                <Wire UId="119"><IdentCon UId="34" /><NameCon UId="38" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="10" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="11" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>系统就绪与故障汇总</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 2: 电机启停自锁控制 -->
      <SW.Blocks.CompileUnit ID="2" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="21"><Symbol><Component Name="SB1_Start" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="22"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="23"><Symbol><Component Name="SB2_Stop" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="24"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="25"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Part Name="Contact" UId="26" />
                <Part Name="Contact" UId="27" />
                <Part Name="O" UId="28"><TemplateValue Name="Card" Type="Cardinality">2</TemplateValue></Part>
                <Part Name="Contact" UId="29" />
                <Part Name="Contact" UId="30" />
                <Part Name="Coil" UId="31" />
              </Parts>
              <Wires>
                <Wire UId="201"><Powerrail /><NameCon UId="26" Name="in" /><NameCon UId="27" Name="in" /></Wire>
                <Wire UId="202"><IdentCon UId="21" /><NameCon UId="26" Name="operand" /></Wire>
                <Wire UId="203"><IdentCon UId="22" /><NameCon UId="27" Name="operand" /></Wire>
                <Wire UId="204"><NameCon UId="26" Name="out" /><NameCon UId="28" Name="in1" /></Wire>
                <Wire UId="205"><NameCon UId="27" Name="out" /><NameCon UId="28" Name="in2" /></Wire>
                <Wire UId="206"><NameCon UId="28" Name="out" /><NameCon UId="29" Name="in" /></Wire>
                <Wire UId="207"><IdentCon UId="23" /><NameCon UId="29" Name="operand" /></Wire>
                <Wire UId="208"><NameCon UId="29" Name="out" /><NameCon UId="30" Name="in" /></Wire>
                <Wire UId="209"><IdentCon UId="24" /><NameCon UId="30" Name="operand" /></Wire>
                <Wire UId="210"><NameCon UId="30" Name="out" /><NameCon UId="31" Name="in" /></Wire>
                <Wire UId="211"><IdentCon UId="25" /><NameCon UId="31" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="20" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="21" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>电机启停自锁控制</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 3: 主接触器与运行灯输出 -->
      <SW.Blocks.CompileUnit ID="3" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="31"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="32"><Symbol><Component Name="KM1_Cmd" /></Symbol></Access>
                <Part Name="Contact" UId="33" />
                <Part Name="Coil" UId="34" />

                <Access Scope="GlobalVariable" UId="35"><Symbol><Component Name="KM1_Fbk" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="36"><Symbol><Component Name="HL1_Run" /></Symbol></Access>
                <Part Name="Contact" UId="37" />
                <Part Name="Coil" UId="38" />
              </Parts>
              <Wires>
                <Wire UId="301"><Powerrail /><NameCon UId="33" Name="in" /></Wire>
                <Wire UId="302"><IdentCon UId="31" /><NameCon UId="33" Name="operand" /></Wire>
                <Wire UId="303"><NameCon UId="33" Name="out" /><NameCon UId="34" Name="in" /></Wire>
                <Wire UId="304"><IdentCon UId="32" /><NameCon UId="34" Name="operand" /></Wire>

                <Wire UId="305"><Powerrail /><NameCon UId="37" Name="in" /></Wire>
                <Wire UId="306"><IdentCon UId="35" /><NameCon UId="37" Name="operand" /></Wire>
                <Wire UId="307"><NameCon UId="37" Name="out" /><NameCon UId="38" Name="in" /></Wire>
                <Wire UId="308"><IdentCon UId="36" /><NameCon UId="38" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="30" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="31" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>主接触器与运行灯输出</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 4: 自动模式物料触发辅助继电器 KA1 -->
      <SW.Blocks.CompileUnit ID="4" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="41"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="42"><Symbol><Component Name="SA1_Auto" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="43"><Symbol><Component Name="SQ1_Sensor" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="44"><Symbol><Component Name="KA1_Cmd" /></Symbol></Access>
                <Part Name="Contact" UId="45" />
                <Part Name="Contact" UId="46" />
                <Part Name="Contact" UId="47" />
                <Part Name="Coil" UId="48" />
              </Parts>
              <Wires>
                <Wire UId="401"><Powerrail /><NameCon UId="45" Name="in" /></Wire>
                <Wire UId="402"><IdentCon UId="41" /><NameCon UId="45" Name="operand" /></Wire>
                <Wire UId="403"><NameCon UId="45" Name="out" /><NameCon UId="46" Name="in" /></Wire>
                <Wire UId="404"><IdentCon UId="42" /><NameCon UId="46" Name="operand" /></Wire>
                <Wire UId="405"><NameCon UId="46" Name="out" /><NameCon UId="47" Name="in" /></Wire>
                <Wire UId="406"><IdentCon UId="43" /><NameCon UId="47" Name="operand" /></Wire>
                <Wire UId="407"><NameCon UId="47" Name="out" /><NameCon UId="48" Name="in" /></Wire>
                <Wire UId="408"><IdentCon UId="44" /><NameCon UId="48" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="40" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="41" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>自动模式物料触发辅助继电器 KA1</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 5: 启动反馈超时检测 (5s) -->
      <SW.Blocks.CompileUnit ID="5" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="51"><Symbol><Component Name="KM1_Cmd" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="52"><Symbol><Component Name="KM1_Fbk" /></Symbol></Access>
                <Access Scope="TypedConstant" UId="53">
                  <Constant>
                    <ConstantType>Time</ConstantType>
                    <ConstantValue>T#5s</ConstantValue>
                  </Constant>
                </Access>
                <Access Scope="GlobalVariable" UId="54"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Part Name="Contact" UId="55" />
                <Part Name="Contact" UId="56"><Negated Name="operand" /></Part>
                <Part Name="TON" Version="1.0" UId="57">
                  <Instance Scope="GlobalVariable">
                    <Component Name="TON_StartTimeout" />
                  </Instance>
                  <TemplateValue Name="time_type" Type="Type">Time</TemplateValue>
                </Part>
                <Part Name="SCoil" UId="58" />
              </Parts>
              <Wires>
                <Wire UId="501"><Powerrail /><NameCon UId="55" Name="in" /></Wire>
                <Wire UId="502"><IdentCon UId="51" /><NameCon UId="55" Name="operand" /></Wire>
                <Wire UId="503"><NameCon UId="55" Name="out" /><NameCon UId="56" Name="in" /></Wire>
                <Wire UId="504"><IdentCon UId="52" /><NameCon UId="56" Name="operand" /></Wire>
                <Wire UId="505"><NameCon UId="56" Name="out" /><NameCon UId="57" Name="IN" /></Wire>
                <Wire UId="506"><IdentCon UId="53" /><NameCon UId="57" Name="PT" /></Wire>
                <Wire UId="507"><NameCon UId="57" Name="Q" /><NameCon UId="58" Name="in" /></Wire>
                <Wire UId="508"><IdentCon UId="54" /><NameCon UId="58" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="50" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="51" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动反馈超时检测 (5s)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 6: 故障复位 -->
      <SW.Blocks.CompileUnit ID="6" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="61"><Symbol><Component Name="SB3_Reset" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="62"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="63"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="64"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Part Name="Contact" UId="65" />
                <Part Name="Contact" UId="66" />
                <Part Name="RCoil" UId="67" />
                <Part Name="RCoil" UId="68" />
              </Parts>
              <Wires>
                <Wire UId="601"><Powerrail /><NameCon UId="65" Name="in" /></Wire>
                <Wire UId="602"><IdentCon UId="61" /><NameCon UId="65" Name="operand" /></Wire>
                <Wire UId="603"><NameCon UId="65" Name="out" /><NameCon UId="66" Name="in" /></Wire>
                <Wire UId="604"><IdentCon UId="62" /><NameCon UId="66" Name="operand" /></Wire>
                <Wire UId="605"><NameCon UId="66" Name="out" /><NameCon UId="67" Name="in" /><NameCon UId="68" Name="in" /></Wire>
                <Wire UId="606"><IdentCon UId="63" /><NameCon UId="67" Name="operand" /></Wire>
                <Wire UId="607"><IdentCon UId="64" /><NameCon UId="68" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="60" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="61" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障复位</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 7: 柜门指示灯输出 -->
      <SW.Blocks.CompileUnit ID="7" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="71"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="72"><Symbol><Component Name="HL2_Fault" /></Symbol></Access>
                <Part Name="Contact" UId="73" />
                <Part Name="Coil" UId="74" />

                <Access Scope="GlobalVariable" UId="75"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="76"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="77"><Symbol><Component Name="HL3_Ready" /></Symbol></Access>
                <Part Name="Contact" UId="78" />
                <Part Name="Contact" UId="79"><Negated Name="operand" /></Part>
                <Part Name="Coil" UId="80" />
              </Parts>
              <Wires>
                <Wire UId="701"><Powerrail /><NameCon UId="73" Name="in" /></Wire>
                <Wire UId="702"><IdentCon UId="71" /><NameCon UId="73" Name="operand" /></Wire>
                <Wire UId="703"><NameCon UId="73" Name="out" /><NameCon UId="74" Name="in" /></Wire>
                <Wire UId="704"><IdentCon UId="72" /><NameCon UId="74" Name="operand" /></Wire>

                <Wire UId="705"><Powerrail /><NameCon UId="78" Name="in" /></Wire>
                <Wire UId="706"><IdentCon UId="75" /><NameCon UId="78" Name="operand" /></Wire>
                <Wire UId="707"><NameCon UId="78" Name="out" /><NameCon UId="79" Name="in" /></Wire>
                <Wire UId="708"><IdentCon UId="76" /><NameCon UId="79" Name="operand" /></Wire>
                <Wire UId="709"><NameCon UId="79" Name="out" /><NameCon UId="80" Name="in" /></Wire>
                <Wire UId="710"><IdentCon UId="77" /><NameCon UId="80" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="70" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="71" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>柜门指示灯输出</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>
    </ObjectList>
  </SW.Blocks.OB>
</Document>
`;

export const SAMPLE_TIA_FILES: { name: string; text: string }[] = [
  { name: 'PLC_Tags.xml', text: PLC_TAGS_XML },
  { name: 'Main_OB1.xml', text: MAIN_OB1_XML },
];

export const SAMPLE_SCL_SOURCE = `ORGANIZATION_BLOCK "Main"
TITLE = 电机启停与安全联锁控制 (SCL 等效程序)
{ S7_Optimized_Access := 'TRUE' }
VERSION : 0.1
BEGIN
    // 1. 系统就绪与故障汇总
    IF NOT "FR1_Ok" THEN
        "Fault_Thermal" := TRUE;
    END_IF;

    "Fault_Any" := "Fault_Timeout" OR "Fault_Thermal";
    "Sys_Ready" := "SB0_EStop" AND "FR1_Ok" AND NOT "Fault_Any";

    // 2. 电机启停自锁控制
    "Motor_Run" := ("SB1_Start" OR "Motor_Run") AND "SB2_Stop" AND "Sys_Ready";

    // 3. 主接触器与运行灯输出
    "KM1_Cmd" := "Motor_Run";
    "HL1_Run" := "KM1_Fbk";

    // 4. 自动模式物料触发辅助继电器 KA1
    "KA1_Cmd" := "Motor_Run" AND "SA1_Auto" AND "SQ1_Sensor";

    // 5. 启动反馈超时检测 (5s)
    "TON_StartTimeout"(
        IN := "KM1_Cmd" AND NOT "KM1_Fbk",
        PT := T#5s
    );
    IF "TON_StartTimeout".Q THEN
        "Fault_Timeout" := TRUE;
    END_IF;

    // 6. 故障复位
    IF "SB3_Reset" AND "FR1_Ok" THEN
        "Fault_Timeout" := FALSE;
        "Fault_Thermal" := FALSE;
    END_IF;

    // 7. 柜门指示灯输出
    "HL2_Fault" := "Fault_Any";
    "HL3_Ready" := "Sys_Ready" AND NOT "Motor_Run";
END_ORGANIZATION_BLOCK
`;

export function getBrandSampleFiles(brand: 'siemens' | 'mitsubishi' | 'inovance'): { name: string; text: string }[] {
  if (brand === 'siemens') return SAMPLE_TIA_FILES;

  const isMitsu = brand === 'mitsubishi';
  const csvTags = [
    'Name,Address,DataType,Comment',
    `SB1_Start,X0,Bool,${isMitsu ? '启动按钮 NO (FX X0)' : '启动按钮 NO (汇川 X0)'}`,
    `SB2_Stop,X1,Bool,停止按钮 NC (X1)`,
    `SB0_EStop,X2,Bool,急停按钮 NC (X2)`,
    `SA1_Auto,X3,Bool,手自动旋钮 (X3)`,
    `SB3_Reset,X4,Bool,故障复位 NO (X4)`,
    `KM1_Fbk,X5,Bool,KM1 运行反馈 (X5)`,
    `FR1_Ok,X6,Bool,FR1 热继正常 NC (X6)`,
    `SQ1_Sensor,X7,Bool,现场到位光电 (X7)`,
    `KM1_Cmd,Y0,Bool,${isMitsu ? 'KM1 主接触器 (FX Y0)' : 'KM1 主接触器 (汇川 Y0)'}`,
    `KA1_Cmd,Y1,Bool,KA1 辅助继电器 (Y1)`,
    `HL1_Run,Y2,Bool,绿色运行指示灯 (Y2)`,
    `HL2_Fault,Y3,Bool,红色故障报警灯 (Y3)`,
    `HL3_Ready,Y4,Bool,黄色就绪指示灯 (Y4)`,
    `Sys_Ready,M0,Bool,系统就绪标志 (M0)`,
    `Motor_Run,M1,Bool,电机运行保持 (M1)`,
    `Fault_Timeout,M2,Bool,启动反馈超时5s故障 (M2)`,
    `Fault_Thermal,M3,Bool,热继过载故障 (M3)`,
    `Fault_Any,M4,Bool,综合故障标志 (M4)`,
  ].join('\n');

  return [
    { name: isMitsu ? 'FX5U_Devices.csv' : 'Inovance_Tags.csv', text: csvTags },
    SAMPLE_TIA_FILES[1], // Same symbolic LAD Main_OB1 works transparently via brand tag table!
  ];
}

export function getBrandSampleStSource(brand: 'siemens' | 'mitsubishi' | 'inovance'): string {
  if (brand === 'siemens') return SAMPLE_SCL_SOURCE;
  const header =
    brand === 'mitsubishi'
      ? '// 三菱 GX Works3 (FX5U / FX3U) ST 示例程序 — 软元件 X0~X7 / Y0~Y4 / M0~M4\n'
      : '// 汇川 AutoShop / InoProShop (Easy521 / H5U) ST 示例程序 — 点位 X0~X7 / Y0~Y4 / M0~M4\n';
  return header + SAMPLE_SCL_SOURCE;
}


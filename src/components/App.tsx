import '../App.css'
import { TelemetryProvider } from '../utilities/TelemetryProvider'
import ValueTile from './ValueTile'
import BoolTile from './BoolTile'
import { RPMTile } from './RPMTile'

function App() {
  return (
    <>
      <h1>Dash</h1>
      <TelemetryProvider>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
        }}>
          <ValueTile title='Battery Volts' id='BatteryVoltage' unit='V'></ValueTile>
          <BoolTile title='Oil Pressure' id='OilPressureLight' trueColor='#d84646' falseColor='#222222' undefinedColor='#222222'></BoolTile>
          <ValueTile title='RPM' id='RPM' unit='rpm'></ValueTile>
          <ValueTile title='Air temp' id='AirTemp' unit='C'></ValueTile>
        </div>
        <RPMTile id='RPM' green={5000} yellow={10500} red={13500} limit={15000} width='100%' height='100px'></RPMTile>
      </TelemetryProvider>
    </>
  )
}

export default App

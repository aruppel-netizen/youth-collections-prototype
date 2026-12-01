import { StoreProvider, useStore } from './state/store'
import { ControlPanel } from './panel/ControlPanel'
import { StatusBar, Toast } from './components/Chrome'
import { SearchScreen } from './screens/SearchScreen'
import { ResultsScreen } from './screens/ResultsScreen'
import { MapScreen } from './screens/MapScreen'
import { FiltersScreen } from './screens/FiltersScreen'
import { CardScreen } from './screens/CardScreen'

const SCREENS = { search: SearchScreen, results: ResultsScreen, map: MapScreen, filters: FiltersScreen, card: CardScreen }

function Phone() {
  const { s } = useStore()
  const Screen = SCREENS[s.screen]
  return (
    <div className="phone" aria-label="Прототип приложения Циан">
      <StatusBar />
      <Screen />
      <Toast />
      <div className="home-ind" />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <main className="stage">
        <ControlPanel />
        <Phone />
      </main>
    </StoreProvider>
  )
}

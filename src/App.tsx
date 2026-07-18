import { GameProvider, useGame } from './state/GameContext';
import { ArrestScreen } from './screens/ArrestScreen';
import { BriefingScreen } from './screens/BriefingScreen';
import { CaseEndScreen } from './screens/CaseEndScreen';
import { CityScreen } from './screens/CityScreen';
import { DossierScreen } from './screens/DossierScreen';
import { TitleScreen } from './screens/TitleScreen';
import { TravelScreen } from './screens/TravelScreen';

function Screens() {
  const { screen } = useGame();
  switch (screen) {
    case 'title':
      return <TitleScreen />;
    case 'briefing':
      return <BriefingScreen />;
    case 'city':
      return <CityScreen />;
    case 'travel':
      return <TravelScreen />;
    case 'dossier':
      return <DossierScreen />;
    case 'arrest':
      return <ArrestScreen />;
    case 'caseEnd':
      return <CaseEndScreen />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <Screens />
    </GameProvider>
  );
}

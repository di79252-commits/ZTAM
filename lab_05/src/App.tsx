
import { IonApp,IonRouterOutlet,IonTabs,IonTabBar,IonTabButton,IonIcon,IonLabel,setupIonicReact } from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { Route, Navigate } from 'react-router-dom';

import {
  triangle,
  ellipse,
  square,
  calculator
} from 'ionicons/icons';

import Tab1 from './pages/Tab1';
import Tab2 from './pages/Tab2';
import Tab3 from './pages/Tab3';
import Tab4 from './pages/Tab4';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

import './theme/variables.css';

setupIonicReact();

const App = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>

          <IonRouterOutlet>
            <Route
              path="/tab1"
              element={<Tab1 />}
            />

            <Route
              path="/tab2"
              element={<Tab2 />}
            />

            <Route
              path="/tab3"
              element={<Tab3 />}
            />

            <Route
              path="/tab4"
              element={<Tab4 />}
            />

            <Route
              exact
              path="/"
              element={<Navigate to="/tab1" replace />}
            />
          </IonRouterOutlet>

          <IonTabBar slot="bottom">

            <IonTabButton tab="tab1" href="/tab1">
              <IonIcon icon={triangle} />
              <IonLabel>Obrazki</IonLabel>
            </IonTabButton>

            <IonTabButton tab="tab2" href="/tab2">
              <IonIcon icon={ellipse} />
              <IonLabel>Liczby pierwsze</IonLabel>
            </IonTabButton>

            <IonTabButton tab="tab3" href="/tab3">
              <IonIcon icon={square} />
              <IonLabel>Slajdy</IonLabel>
            </IonTabButton>

            <IonTabButton tab="tab4" href="/tab4">
              <IonIcon icon={calculator} />
              <IonLabel>Kalkulator</IonLabel>
            </IonTabButton>

          </IonTabBar>

        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;

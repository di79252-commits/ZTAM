
import { IonContent,IonHeader,IonPage,IonTitle,IonToolbar,IonList,IonItem,IonThumbnail,IonLabel } from '@ionic/react';

import './Tab1.css';

type Item = {
  src: string;
  text: string;
};

const items: Item[] = [
  { src: 'https://picsum.photos/id/10/200/200', text: 'Las' },
  { src: 'https://picsum.photos/id/11/200/200', text: 'Rzeka' },
  { src: 'https://picsum.photos/id/12/200/200', text: 'Góry' },
  { src: 'https://picsum.photos/id/13/200/200', text: 'Miasto' },
  { src: 'https://picsum.photos/id/14/200/200', text: 'Przyroda' }
];

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Obrazki</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonList>
          {items.map((image) => (
            <IonItem key={image.src}>
              <IonThumbnail slot="start">
                <img
                  src={image.src}
                  alt={image.text}
                  loading="lazy"
                />
              </IonThumbnail>

              <IonLabel>{image.text}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;

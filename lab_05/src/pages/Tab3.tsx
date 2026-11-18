
import { useState } from 'react';

import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import '@ionic/react/css/ionic-swiper.css';

import './Tab3.css';

const Tab3: React.FC = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  const [disablePrev, setDisablePrev] = useState(true);
  const [disableNext, setDisableNext] = useState(false);

  // Aktualizacja stanu przycisków
  const slideChange = (s: SwiperType) => {
    setDisablePrev(s.isBeginning);
    setDisableNext(s.isEnd);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Pokaz slajdów</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <Swiper
          className="slajdy"
          initialSlide={0}
          speed={300}
          onSwiper={setSwiper}
          onSlideChange={slideChange}
        >
          <SwiperSlide>
            <div className="slide-content">
              <h2>Slajd 1</h2>
              <p>Witamy w pokazie slajdów!</p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-content">
              <h2>Slajd 2</h2>
              <p>Biblioteka Swiper umożliwia przesuwanie slajdów.</p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-content">
              <h2>Slajd 3</h2>
              <p>Możemy korzystać z gestów i przycisków.</p>
            </div>
          </SwiperSlide>
        </Swiper>

        <IonGrid>
          <IonRow>
            <IonCol>
              <IonButton
                expand="block"
                disabled={disablePrev}
                onClick={() => swiper?.slidePrev()}
              >
                PREV
              </IonButton>
            </IonCol>

            <IonCol>
              <IonButton
                expand="block"
                disabled={disableNext}
                onClick={() => swiper?.slideNext()}
              >
                NEXT
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;

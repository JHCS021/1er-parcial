import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';
import { home } from 'ionicons/icons';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Presentacion</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className='ion-padding ion-text-center' fullscreen>
        <img src="/public/foto.jpeg" width={250} alt="Foto"/>
        <h1>Jose Cuevas 2018-6516</h1>
      </IonContent>
    </IonPage>
  );
};

export default Home;

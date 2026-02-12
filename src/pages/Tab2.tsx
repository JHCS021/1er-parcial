import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab2.css';
import { useState} from 'react';

const Tabla: React.FC = () => {
  const [numero, setnumero] = useState<number>(0);
  const [tabla, setTabla] = useState<string[]>([]);

  const generar = () =>
    setTabla(Array.from({length: 14}, (_, i) => 
      `${numero} x ${i + 1} = ${numero * (i + 1)}`));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tabla</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent  className='ion-padding ion-text-center' fullscreen>
        <IonInput
          type="number"
          placeholder="número"
          onIonChange={e => setnumero(Number(e.detail.value))}
        />
        <IonButton expand='block' onClick={generar}>
          Generar
          </IonButton>

          {(tabla.map((fila, i) => <p key={i}>{fila}</p>))}
      </IonContent>
    </IonPage>
  );
};

export default Tabla;

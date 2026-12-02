
import { useEffect, useState } from 'react';
import { isPlatform } from '@ionic/react';

import {
  Camera,
  CameraResultType,
  CameraSource,
  type Photo,
} from '@capacitor/camera';

import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';
import { Geolocation } from '@capacitor/geolocation';

export type UserPhoto = {
  filepath: string;
  webviewPath?: string;
  lat?: number;
  lon?: number;
  temp?: number;
};

const PHOTO_STORAGE = 'photos';

export function usePhotoGallery() {
  const [photos, setPhotos] = useState<UserPhoto[]>([]);

  // Wczytywanie zapisanych zdjęć po uruchomieniu aplikacji
  useEffect(() => {
    const loadSaved = async () => {
      try {
        const { value } = await Preferences.get({
          key: PHOTO_STORAGE,
        });

        const photosInStorage: UserPhoto[] = value
          ? JSON.parse(value)
          : [];

        if (!isPlatform('hybrid')) {
          for (const photo of photosInStorage) {
            const file = await Filesystem.readFile({
              path: photo.filepath,
              directory: Directory.Data,
            });

            photo.webviewPath =
              `data:image/jpeg;base64,${file.data}`;
          }
        }

        setPhotos(photosInStorage);
      } catch (error) {
        console.error('Błąd wczytywania zdjęć:', error);
      }
    };

    loadSaved();
  }, []);

  // Pobieranie lokalizacji i temperatury z Open-Meteo
  const getPlace = async (): Promise<Partial<UserPhoto>> => {
    try {
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 20000,
      });

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`
      );

      if (!response.ok) {
        throw new Error('Błąd odpowiedzi Open-Meteo');
      }

      const data = await response.json();

      return {
        lat,
        lon,
        temp: data.current.temperature_2m,
      };
    } catch (error) {
      console.error(
        'Nie udało się pobrać lokalizacji lub temperatury:',
        error
      );

      return {};
    }
  };

  // Zapisywanie zdjęcia w pamięci urządzenia
  const savePicture = async (
    photo: Photo,
    fileName: string
  ): Promise<UserPhoto> => {
    let base64Data: string;

    if (isPlatform('hybrid')) {
      const file = await Filesystem.readFile({
        path: photo.path!,
      });

      base64Data = file.data as string;
    } else {
      base64Data = await base64FromPath(photo.webPath!);
    }

    const savedFile = await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data,
    });

    if (isPlatform('hybrid')) {
      return {
        filepath: savedFile.uri,
        webviewPath: Capacitor.convertFileSrc(savedFile.uri),
      };
    }

    return {
      filepath: fileName,
      webviewPath: photo.webPath,
    };
  };

  // Robienie zdjęcia, pobieranie danych i zapisywanie
  const takePhoto = async () => {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      quality: 100,
    });

    const fileName = Date.now() + '.jpeg';

    const savedPhoto = await savePicture(photo, fileName);

    const place = await getPlace();

    const newPhotos = [
      { ...savedPhoto, ...place },
      ...photos,
    ];

    setPhotos(newPhotos);

    await Preferences.set({
      key: PHOTO_STORAGE,
      value: JSON.stringify(newPhotos),
    });
  };

  return {
    photos,
    takePhoto,
  };
}

// Konwersja zdjęcia do formatu Base64
export async function base64FromPath(
  path: string
): Promise<string> {
  const response = await fetch(path);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject('method did not return a string');
      }
    };

    reader.readAsDataURL(blob);
  });
}

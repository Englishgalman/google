'use client';

import type { Device } from '@/lib/types';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { Circle } from 'lucide-react';

interface DeviceMapProps {
  devices: Device[];
}

function getStatusColor(status: Device['status']) {
  switch (status) {
    case 'в сети':
      return 'green';
    case 'не в сети':
      return 'gray';
    case 'ошибка':
      return 'red';
  }
}

export function DeviceMap({ devices }: DeviceMapProps) {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <div className="text-center p-4">
          <h2 className="text-lg font-semibold">Отсутствует ключ API Google Карт</h2>
          <p className="text-muted-foreground max-w-md">
            Чтобы карта отображалась, укажите ключ API Google Карт в переменных окружения как NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.
          </p>
        </div>
      </div>
    );
  }

  const center = devices.length > 0 ? devices[0].location : { lat: 40.7128, lng: -74.0060 };

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <Map
        mapId="equip-track-map"
        defaultCenter={center}
        defaultZoom={11}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        {devices.map((device) => (
          <AdvancedMarker key={device.id} position={device.location} title={device.name}>
            <div className="relative flex flex-col items-center">
              <div className="p-1 bg-background rounded-full shadow-md">
                <Circle className="h-5 w-5" fill={getStatusColor(device.status)} stroke="white" strokeWidth={1} />
              </div>
              <span className="mt-2 whitespace-nowrap rounded-md bg-background px-2 py-1 text-xs shadow-md">
                {device.name}
              </span>
            </div>
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}

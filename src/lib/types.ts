export type Device = {
  id: string;
  name: string;
  companyId: string;
  status: 'online' | 'offline' | 'error';
  location: {
    lat: number;
    lng: number;
  };
  type: 'Sensor' | 'Gateway' | 'Actuator';
  lastReading: {
    timestamp: number;
    temperature?: number;
    pressure?: number;
    humidity?: number;
  };
};

export type SensorDataPoint = {
  timestamp: number;
  temperature?: number;
  pressure?: number;
  humidity?: number;
};

export type Company = {
  id: string;
  name: string;
};

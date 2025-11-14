export type Device = {
  id: string;
  name: string;
  companyId: string;
  status: 'в сети' | 'не в сети' | 'ошибка';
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

export type MaintenanceTask = {
    id: string;
    deviceId: string;
    companyId: string;
    description: string;
    scheduledDate: string;
    status: 'Запланировано' | 'В процессе' | 'Выполнено' | 'Просрочено';
    assignee?: string;
};

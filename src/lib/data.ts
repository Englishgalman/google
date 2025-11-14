import type { Device, SensorDataPoint, Company, MaintenanceTask } from './types';
import { ru } from 'date-fns/locale';

export const companies: Company[] = [
  { id: 'acme-corp', name: 'Acme Corporation' },
  { id: 'globex-inc', name: 'Globex Inc.' },
];

export const devices: Device[] = [
  {
    id: 'DEV001',
    name: 'Главная насосная станция',
    companyId: 'acme-corp',
    status: 'в сети',
    location: { lat: 40.7128, lng: -74.0060 }, // New York
    type: 'Sensor',
    lastReading: {
      timestamp: Date.now() - 1000 * 60 * 2,
      temperature: 45.2,
      pressure: 1012,
      humidity: 55,
    },
  },
  {
    id: 'DEV002',
    name: 'Датчик уровня в резервуаре',
    companyId: 'acme-corp',
    status: 'в сети',
    location: { lat: 40.7580, lng: -73.9855 }, // Times Square
    type: 'Sensor',
    lastReading: {
      timestamp: Date.now() - 1000 * 60 * 5,
      temperature: 12.5,
      pressure: 1015,
    },
  },
  {
    id: 'DEV003',
    name: 'ОВКВ Западного крыла',
    companyId: 'acme-corp',
    status: 'ошибка',
    location: { lat: 40.6892, lng: -74.0445 }, // Statue of Liberty
    type: 'Actuator',
    lastReading: {
      timestamp: Date.now() - 1000 * 60 * 30,
      temperature: 95.0,
      pressure: 1030,
      humidity: 20,
    },
  },
  {
    id: 'DEV004',
    name: 'Шлюз производственного цеха',
    companyId: 'globex-inc',
    status: 'не в сети',
    location: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
    type: 'Gateway',
    lastReading: {
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
    },
  },
  {
    id: 'DEV005',
    name: 'Буровая площадка Альфа',
    companyId: 'globex-inc',
    status: 'в сети',
    location: { lat: 34.1522, lng: -118.4437 }, // Near LA
    type: 'Sensor',
    lastReading: {
      timestamp: Date.now() - 1000 * 60 * 1,
      temperature: 65.7,
      humidity: 40,
    },
  },
];

const maintenanceTasks: MaintenanceTask[] = [
  {
    id: 'TASK001',
    deviceId: 'DEV001',
    companyId: 'acme-corp',
    description: 'Ежеквартальная проверка насоса',
    scheduledDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    status: 'Выполнено',
    assignee: 'Иван Петров'
  },
  {
    id: 'TASK002',
    deviceId: 'DEV003',
    companyId: 'acme-corp',
    description: 'Замена фильтра HVAC',
    scheduledDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    status: 'Просрочено',
    assignee: 'Сергей Сидоров'
  },
  {
    id: 'TASK003',
    deviceId: 'DEV002',
    companyId: 'acme-corp',
    description: 'Калибровка датчика уровня',
    scheduledDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
    status: 'Запланировано',
    assignee: 'Анна Кузнецова'
  },
    {
    id: 'TASK004',
    deviceId: 'DEV001',
    companyId: 'acme-corp',
    description: 'Проверка герметичности клапанов',
    scheduledDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    status: 'Запланировано',
    assignee: 'Иван Петров'
  },
  {
    id: 'TASK005',
    deviceId: 'DEV005',
    companyId: 'globex-inc',
    description: 'Проверка бурового оборудования',
    scheduledDate: new Date().toISOString(),
    status: 'В процессе',
    assignee: 'John Smith'
  },
];

export const getMaintenanceTasks = (companyId: string): MaintenanceTask[] => maintenanceTasks.filter(t => t.companyId === companyId);

export const getDeviceById = (id: string): Device | undefined => devices.find(d => d.id === id);

// NOTE: This is an insecure way to filter data and is for prototyping only.
// In a real application, this filtering would be enforced by Firestore Security Rules on the server.
// For example: `allow read: if request.auth.token.companyId == resource.data.companyId;`
// This ensures that a user from one company can never access data from another.
export const getDevicesByCompany = (companyId: string): Device[] => devices.filter(d => d.companyId === companyId);

// Generate mock time-series data for a device
export const generateSensorData = (deviceId: string, points: number = 50): SensorDataPoint[] => {
  const data: SensorDataPoint[] = [];
  const now = Date.now();
  const device = getDeviceById(deviceId);
  
  // Base values from the device's last reading or random
  const baseTemp = device?.lastReading.temperature ?? 20 + Math.random() * 50;
  const basePressure = device?.lastReading.pressure ?? 1000 + Math.random() * 20;
  const baseHumidity = device?.lastReading.humidity ?? 40 + Math.random() * 30;

  for (let i = 0; i < points; i++) {
    const timestamp = now - (points - i) * 1000 * 60 * 15; // Every 15 minutes
    const point: SensorDataPoint = { timestamp };

    // Conditionally add data based on what the device initially has
    if (device?.lastReading.temperature !== undefined) {
      point.temperature = parseFloat((baseTemp + (Math.random() - 0.5) * 5 + Math.sin(i / 10) * 3).toFixed(2));
    }
    if (device?.lastReading.pressure !== undefined) {
      point.pressure = parseFloat((basePressure + (Math.random() - 0.5) * 3 + Math.cos(i / 15) * 2).toFixed(2));
    }
    if (device?.lastReading.humidity !== undefined) {
      point.humidity = parseFloat((baseHumidity + (Math.random() - 0.5) * 10 + Math.sin(i / 5) * 5).toFixed(2));
    }
    
    data.push(point);
  }
  return data;
};

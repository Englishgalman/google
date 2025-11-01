import { notFound } from 'next/navigation';
import { getDeviceById, generateSensorData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Thermometer, Gauge, Droplets, MapPin, HardDrive } from 'lucide-react';
import DeviceCharts from '@/components/device-charts';
import DeviceDataTable from '@/components/device-data-table';
import PredictiveInsights from '@/components/predictive-insights';
import type { Device } from '@/lib/types';

function getStatusBadgeVariant(status: Device['status']): 'default' | 'secondary' | 'destructive' {
    switch (status) {
        case 'online':
            return 'default';
        case 'offline':
            return 'secondary';
        case 'error':
            return 'destructive';
    }
}

export default function DeviceDetailPage({ params }: { params: { id: string } }) {
  const device = getDeviceById(params.id);

  if (!device) {
    notFound();
  }
  
  const sensorData = generateSensorData(device.id);

  const { temperature, pressure, humidity } = device.lastReading;

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{device.name}</h2>
          <div className="flex items-center gap-2 text-muted-foreground">
             <MapPin className="h-4 w-4" />
             <span>{device.location.lat.toFixed(4)}, {device.location.lng.toFixed(4)}</span>
             <HardDrive className="h-4 w-4 ml-4" />
             <span>{device.type}</span>
          </div>
        </div>
        <Badge variant={getStatusBadgeVariant(device.status)} className="text-base capitalize">
          {device.status}
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {temperature !== undefined && (
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                  <Thermometer className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{temperature.toFixed(1)} °C</div>
                  <p className="text-xs text-muted-foreground">Last updated {new Date(device.lastReading.timestamp).toLocaleTimeString()}</p>
              </CardContent>
          </Card>
        )}
        {pressure !== undefined && (
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pressure</CardTitle>
                  <Gauge className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{pressure} hPa</div>
                   <p className="text-xs text-muted-foreground">Stable reading</p>
              </CardContent>
          </Card>
        )}
        {humidity !== undefined && (
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                  <Droplets className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{humidity.toFixed(1)} %</div>
                  <p className="text-xs text-muted-foreground">Within normal range</p>
              </CardContent>
          </Card>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Sensor Data History</CardTitle>
                <CardDescription>Visual representation of available sensor data over time.</CardDescription>
            </CardHeader>
            <CardContent>
                <DeviceCharts data={sensorData} />
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Predictive Insights</CardTitle>
                <CardDescription>AI-powered analysis of potential issues.</CardDescription>
            </CardHeader>
            <CardContent>
                <PredictiveInsights device={device} sensorData={sensorData} />
            </CardContent>
        </Card>
      </div>

       <Card>
            <CardHeader>
                <CardTitle>Recent Data Points</CardTitle>
                <CardDescription>Raw data from the last few readings.</CardDescription>
            </CardHeader>
            <CardContent>
                <DeviceDataTable data={sensorData} />
            </CardContent>
        </Card>
    </div>
  );
}

import { notFound } from 'next/navigation';
import { getDeviceById, generateSensorData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Thermometer, Gauge, MapPin, HardDrive } from 'lucide-react';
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
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                <Thermometer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{device.lastReading.temperature?.toFixed(1) ?? 'N/A'} °C</div>
                <p className="text-xs text-muted-foreground">Last updated {new Date(device.lastReading.timestamp).toLocaleTimeString()}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pressure</CardTitle>
                <Gauge className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{device.lastReading.pressure ?? 'N/A'} hPa</div>
                 <p className="text-xs text-muted-foreground">Stable reading</p>
            </CardContent>
        </Card>
        <Card className="lg:col-span-1 md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M14.26 20.74 6.34 12.82a4.95 4.95 0 0 1 0-7.07l7.92-7.92a4.95 4.95 0 0 1 7.07 0l0 0a4.95 4.95 0 0 1 0 7.07l-7.92 7.92a4.95 4.95 0 0 1-7.07 0Z"/></svg>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{device.lastReading.humidity?.toFixed(1) ?? 'N/A'} %</div>
                <p className="text-xs text-muted-foreground">Within normal range</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Sensor Data History</CardTitle>
                <CardDescription>Visual representation of temperature and pressure over time.</CardDescription>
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

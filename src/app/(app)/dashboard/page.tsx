import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getDevicesByCompany } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Device } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

function getStatusColor(status: Device['status']) {
  switch (status) {
    case 'в сети':
      return 'bg-green-500';
    case 'не в сети':
      return 'bg-gray-500';
    case 'ошибка':
      return 'bg-red-500';
  }
}

export default function DashboardPage() {
  // In a real app, this would come from the user's session
  const companyId = 'acme-corp';
  const devices = getDevicesByCompany(companyId);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Обзор</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Всего устройств
            </CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="12" x2="12" y1="2" y2="4"></line><line x1="12" x2="12" y1="20" y2="22"></line><line x1="20" x2="22" y1="12" y2="12"></line><line x1="2" x2="4" y1="12" y2="12"></line></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.length}</div>
            <p className="text-xs text-muted-foreground">
              Все управляемые устройства
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              В сети
            </CardTitle>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.85a10 10 0 0 1 14 0"/><path d="M8.5 16.4a5 5 0 0 1 7 0"/></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.filter(d => d.status === 'в сети').length}</div>
            <p className="text-xs text-muted-foreground">
              В данный момент онлайн
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ошибки</CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.filter(d => d.status === 'ошибка').length}</div>
             <p className="text-xs text-muted-foreground">
              Устройства с ошибками
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Не в сети</CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M2.5 2.5l19 19"/><path d="M12 20h.01"/><path d="M8.53 16.47a5 5 0 0 1 7.07 0"/><path d="M5 12.85a10 10 0 0 1 1.17-2.02M19.83 10.8a15 15 0 0 1-2.22 2.05"/><path d="M2 8.82a15 15 0 0 1 6.13-3.67M19.94 5.2a15 15 0 0 1 .06 3.62"/></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{devices.filter(d => d.status === 'не в сети').length}</div>
             <p className="text-xs text-muted-foreground">
              Не в сети более 1 часа
            </p>
          </CardContent>
        </Card>
      </div>
      
       <Card>
          <CardHeader>
            <CardTitle>Обзор устройств</CardTitle>
            <CardDescription>
              Список всех ваших управляемых устройств.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Статус</TableHead>
                  <TableHead>Имя</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead className="text-right">Температура</TableHead>
                  <TableHead className="text-right">Давление</TableHead>
                  <TableHead className="text-right">Влажность</TableHead>
                  <TableHead className="text-right">Последнее обновление</TableHead>
                  <TableHead><span className="sr-only">Действия</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {devices.map((device) => (
                  <TableRow key={device.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${getStatusColor(device.status)}`}></span>
                        <span className="capitalize">{device.status}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{device.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{device.type}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {device.lastReading.temperature?.toFixed(1) ?? 'N/A'}
                      {device.lastReading.temperature ? ' °C' : ''}
                    </TableCell>
                    <TableCell className="text-right">
                      {device.lastReading.pressure ?? 'N/A'}
                      {device.lastReading.pressure ? ' hPa' : ''}
                    </TableCell>
                    <TableCell className="text-right">
                      {device.lastReading.humidity?.toFixed(1) ?? 'N/A'}
                      {device.lastReading.humidity ? ' %' : ''}
                    </TableCell>
                    <TableCell className="text-right">
                      {new Date(device.lastReading.timestamp).toLocaleTimeString('ru-RU')}
                    </TableCell>
                     <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                          <Link href={`/devices/${device.id}`}>
                            Подробнее
                          </Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}

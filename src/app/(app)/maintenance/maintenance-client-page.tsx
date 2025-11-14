"use client"

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { FileDown } from 'lucide-react';
import type { MaintenanceTask } from '@/lib/types';
import { getDevicesByCompany } from '@/lib/data';
import type { DateRange } from "react-day-picker"

interface MaintenanceClientPageProps {
  tasks: MaintenanceTask[];
}

function getStatusVariant(status: MaintenanceTask['status']): 'default' | 'secondary' | 'outline' | 'destructive' {
    switch (status) {
        case 'Выполнено':
            return 'default';
        case 'Запланировано':
            return 'secondary';
        case 'В процессе':
            return 'outline';
        case 'Просрочено':
            return 'destructive';
    }
}

export function MaintenanceClientPage({ tasks }: MaintenanceClientPageProps) {
    const [deviceFilter, setDeviceFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [dateFilter, setDateFilter] = useState<DateRange | undefined>();

    const companyId = 'acme-corp'; // This would come from session in a real app
    const devices = getDevicesByCompany(companyId);

    const uniqueStatuses = ['all', ...Array.from(new Set(tasks.map(task => task.status)))];

    const filteredTasks = tasks.filter(task => {
        const taskDate = new Date(task.scheduledDate);
        const deviceMatch = deviceFilter === 'all' || task.deviceId === deviceFilter;
        const statusMatch = statusFilter === 'all' || task.status === statusFilter;
        const dateMatch = !dateFilter || (
            (!dateFilter.from || taskDate >= dateFilter.from) &&
            (!dateFilter.to || taskDate <= dateFilter.to)
        );
        return deviceMatch && statusMatch && dateMatch;
    });

  return (
    <div className="space-y-4">
        <Card>
            <CardHeader>
            <CardTitle>Фильтры и отчёты</CardTitle>
            <CardDescription>
                Настройте фильтры для просмотра задач и скачайте отчёт.
            </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                     <div>
                        <label className="text-sm font-medium">Оборудование</label>
                        <Select value={deviceFilter} onValueChange={setDeviceFilter}>
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите оборудование" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Все</SelectItem>
                                {devices.map(device => (
                                    <SelectItem key={device.id} value={device.id}>{device.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <label className="text-sm font-medium">Статус</label>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите статус" />
                            </SelectTrigger>
                            <SelectContent>
                                {uniqueStatuses.map(status => (
                                     <SelectItem key={status} value={status}>{status === 'all' ? 'Все' : status}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Диапазон дат</label>
                        <DatePickerWithRange onDateChange={setDateFilter} />
                    </div>
                    <Button>
                        <FileDown className="mr-2 h-4 w-4" />
                        Скачать отчёт
                    </Button>
                </div>
            </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Задачи по обслуживанию</CardTitle>
            <CardDescription>Список всех задач по техническому обслуживанию.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Оборудование</TableHead>
                        <TableHead>Описание</TableHead>
                        <TableHead>Плановая дата</TableHead>
                        <TableHead>Статус</TableHead>
                        <TableHead>Исполнитель</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map(task => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium">{devices.find(d => d.id === task.deviceId)?.name ?? 'N/A'}</TableCell>
                                <TableCell>{task.description}</TableCell>
                                <TableCell>{new Date(task.scheduledDate).toLocaleDateString('ru-RU')}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(task.status)}>{task.status}</Badge>
                                </TableCell>
                                <TableCell>{task.assignee}</TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground h-24">
                                Задачи по обслуживанию не найдены.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}

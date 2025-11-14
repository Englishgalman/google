import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SensorDataPoint } from "@/lib/types"

interface DeviceDataTableProps {
    data: SensorDataPoint[]
}

export default function DeviceDataTable({ data }: DeviceDataTableProps) {
    // Show latest 10 readings, newest first
    const recentData = [...data].reverse().slice(0, 10)
    
    if (recentData.length === 0) {
        return <p className="text-muted-foreground">Нет доступных свежих данных.</p>
    }
    
    // Check which columns to display
    const hasTemperature = recentData.some(d => d.temperature !== undefined);
    const hasPressure = recentData.some(d => d.pressure !== undefined);
    const hasHumidity = recentData.some(d => d.humidity !== undefined);

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Время</TableHead>
                    {hasTemperature && <TableHead className="text-right">Температура (°C)</TableHead>}
                    {hasPressure && <TableHead className="text-right">Давление (гПа)</TableHead>}
                    {hasHumidity && <TableHead className="text-right">Влажность (%)</TableHead>}
                </TableRow>
            </TableHeader>
            <TableBody>
                {recentData.map((d) => (
                    <TableRow key={d.timestamp}>
                        <TableCell className="font-medium">{new Date(d.timestamp).toLocaleString('ru-RU')}</TableCell>
                        {hasTemperature && <TableCell className="text-right">{d.temperature?.toFixed(2) ?? 'N/A'}</TableCell>}
                        {hasPressure && <TableCell className="text-right">{d.pressure?.toFixed(2) ?? 'N/A'}</TableCell>}
                        {hasHumidity && <TableCell className="text-right">{d.humidity?.toFixed(2) ?? 'N/A'}</TableCell>}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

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

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead className="text-right">Temperature (°C)</TableHead>
                    <TableHead className="text-right">Pressure (hPa)</TableHead>
                    <TableHead className="text-right">Humidity (%)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {recentData.map((d) => (
                    <TableRow key={d.timestamp}>
                        <TableCell className="font-medium">{new Date(d.timestamp).toLocaleString()}</TableCell>
                        <TableCell className="text-right">{d.temperature.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{d.pressure.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{d.humidity.toFixed(2)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

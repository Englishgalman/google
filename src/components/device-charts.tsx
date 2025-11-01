"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartTooltipContent, ChartContainer, ChartConfig } from "@/components/ui/chart"
import type { SensorDataPoint } from "@/lib/types"

interface DeviceChartsProps {
    data: SensorDataPoint[]
}

const chartConfig = {
  temperature: {
    label: "Temp (°C)",
    color: "hsl(var(--chart-1))",
  },
  pressure: {
    label: "Pressure (hPa)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export default function DeviceCharts({ data }: DeviceChartsProps) {
    const chartData = data.map(d => ({
        time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
        temperature: d.temperature,
        pressure: d.pressure
    }));

    return (
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} />
                <Line yAxisId="left" type="monotone" dataKey="temperature" stroke={chartConfig.temperature.color} strokeWidth={2} dot={false} name={chartConfig.temperature.label} />
                <Line yAxisId="right" type="monotone" dataKey="pressure" stroke={chartConfig.pressure.color} strokeWidth={2} dot={false} name={chartConfig.pressure.label} />
            </LineChart>
        </ChartContainer>
    )
}

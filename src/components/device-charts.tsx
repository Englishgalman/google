"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { ChartTooltipContent, ChartContainer, ChartConfig } from "@/components/ui/chart"
import type { SensorDataPoint } from "@/lib/types"
import { useMemo } from "react";

interface DeviceChartsProps {
    data: SensorDataPoint[]
}

const chartConfigBase = {
  temperature: {
    label: "Темп. (°C)",
    color: "hsl(var(--chart-1))",
  },
  pressure: {
    label: "Давление (гПа)",
    color: "hsl(var(--chart-2))",
  },
  humidity: {
    label: "Влажность (%)",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

export default function DeviceCharts({ data }: DeviceChartsProps) {
    const chartData = data.map(d => ({
        time: new Date(d.timestamp).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit'}),
        temperature: d.temperature,
        pressure: d.pressure,
        humidity: d.humidity
    }));

    const availableMetrics = useMemo(() => {
        const metrics: (keyof typeof chartConfigBase)[] = [];
        if (data.some(d => d.temperature !== undefined)) metrics.push('temperature');
        if (data.some(d => d.pressure !== undefined)) metrics.push('pressure');
        if (data.some(d => d.humidity !== undefined)) metrics.push('humidity');
        return metrics;
    }, [data]);
    
    const chartConfig = availableMetrics.reduce((acc, metric) => {
        acc[metric] = chartConfigBase[metric];
        return acc;
    }, {} as ChartConfig);

    if (availableMetrics.length === 0) {
        return <div className="flex items-center justify-center h-[250px] text-muted-foreground">Нет данных для отображения.</div>
    }

    return (
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 20,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend verticalAlign="bottom" height={30} />

                {availableMetrics.map((metric, index) => (
                    <Line 
                        key={metric}
                        yAxisId={index % 2 === 0 ? "left" : "right"} 
                        type="monotone" 
                        dataKey={metric} 
                        stroke={chartConfig[metric]?.color} 
                        strokeWidth={2} 
                        dot={false} 
                        name={chartConfig[metric]?.label} />
                ))}

            </LineChart>
        </ChartContainer>
    )
}

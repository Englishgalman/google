"use client"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Wand2, Loader2 } from "lucide-react"
import type { Device, SensorDataPoint } from "@/lib/types"
import { getPredictiveInsights } from '@/lib/actions'
import { useToast } from '@/hooks/use-toast'

interface PredictiveInsightsProps {
    device: Device,
    sensorData: SensorDataPoint[]
}

export default function PredictiveInsights({ device, sensorData }: PredictiveInsightsProps) {
    const [loading, setLoading] = useState(false)
    const [insight, setInsight] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)
    const { toast } = useToast()

    const handleGenerate = async () => {
        setLoading(true)
        setError(null)
        setInsight(null)

        try {
            const dataToAnalyze = {
                deviceInfo: device,
                recentReadings: sensorData.slice(-10) // Send last 10 readings
            };
            const result = await getPredictiveInsights({ 
                equipmentData: JSON.stringify(dataToAnalyze, null, 2),
                language: 'ru-RU' 
            });
            setInsight(result.summary);
        } catch (e) {
            const errorMessage = "Не удалось сгенерировать аналитику. Пожалуйста, попробуйте еще раз."
            setError(errorMessage)
            toast({
              variant: "destructive",
              title: "Ошибка анализа",
              description: errorMessage,
            })
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-4">
            <Button onClick={handleGenerate} disabled={loading} className="w-full bg-accent hover:bg-accent/90">
                {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                )}
                Анализировать
            </Button>
            {insight && (
                <Alert>
                    <Wand2 className="h-4 w-4" />
                    <AlertTitle>Сводка ИИ</AlertTitle>
                    <AlertDescription>{insight}</AlertDescription>
                </Alert>
            )}
             {!insight && !loading && !error && (
                <div className="text-center text-sm text-muted-foreground py-4">
                    Нажмите кнопку, чтобы сгенерировать сводку потенциальных проблем на основе ИИ.
                </div>
            )}
        </div>
    )
}

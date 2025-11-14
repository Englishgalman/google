import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Плановое обслуживание</h2>
        <p className="text-muted-foreground">
          Управление плановым обслуживанием и отчётность.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Отчёты</CardTitle>
          <CardDescription>
            Здесь вы можете скачать отчёты по обслуживанию оборудования.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button>
            <FileDown className="mr-2 h-4 w-4" />
            Скачать отчёт
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

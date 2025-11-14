import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileDown, PlusCircle } from 'lucide-react';
import { MaintenanceClientPage } from './maintenance-client-page';
import { getMaintenanceTasks } from '@/lib/data';

export default function MaintenancePage() {
  // In a real app, this would come from the user's session
  const companyId = 'acme-corp';
  const tasks = getMaintenanceTasks(companyId);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Плановое обслуживание</h2>
          <p className="text-muted-foreground">
            Управление плановым обслуживанием и отчётность.
          </p>
        </div>
        <div className="flex items-center space-x-2">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Новая задача
            </Button>
        </div>
      </div>
      <MaintenanceClientPage tasks={tasks} />
    </div>
  );
}

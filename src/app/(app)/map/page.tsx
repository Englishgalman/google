"use client"
import { DeviceMap } from "@/components/device-map";
import { companies, getDevicesByCompany } from "@/lib/data";

export default function MapPage() {
    // In a real app, this would come from the user's session
    const companyId = 'acme-corp';
    const devices = getDevicesByCompany(companyId);
    const company = companies.find(c => c.id === companyId);
  
    return (
        <div className="flex-1 flex flex-col h-full">
            <header className="bg-background border-b p-4">
                <h1 className="text-xl font-semibold">Карта устройств</h1>
                <p className="text-sm text-muted-foreground">Отображение всех устройств для {company?.name}</p>
            </header>
            <main className="flex-1">
                <DeviceMap devices={devices} />
            </main>
        </div>
    );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your account and company settings.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Under Construction</CardTitle>
          <CardDescription>
            This page is currently under development. Check back soon!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Here you will be able to manage user roles, API keys, billing information, and more.</p>
        </CardContent>
      </Card>
    </div>
  );
}

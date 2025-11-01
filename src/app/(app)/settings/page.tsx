import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Настройки</h2>
        <p className="text-muted-foreground">
          Управление аккаунтом и настройками компании.
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Профиль</TabsTrigger>
          <TabsTrigger value="billing">Оплата</TabsTrigger>
          <TabsTrigger value="team">Команда</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Профиль</CardTitle>
              <CardDescription>
                Здесь вы можете управлять настройками своего личного профиля.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>В разработке.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Оплата</CardTitle>
              <CardDescription>
                Управляйте своей подпиской и просматривайте историю платежей.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>В разработке.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Настройки команды</CardTitle>
              <CardDescription>
                Управляйте членами команды и их ролями.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>В разработке.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

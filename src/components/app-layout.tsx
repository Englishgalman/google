'use client';

import React from 'react';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  // `defaultOpen` controls if the sidebar is open on large screens.
  // The component handles cookies to remember the user's preference.
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

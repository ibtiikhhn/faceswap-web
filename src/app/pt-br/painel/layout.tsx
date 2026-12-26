import type { Metadata } from 'next';
import { DashboardShell } from '@/components/dashboard';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  description: 'Acesse suas criações, confira o saldo de créditos e gerencie sua conta no SwapThisFace.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardShell locale="pt-BR">{children}</DashboardShell>;
}

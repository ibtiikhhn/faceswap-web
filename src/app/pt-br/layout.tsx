import { PublicLayout, publicMetadata } from '@/components/public-layout';

export const metadata = publicMetadata('pt-BR');

export default function BrazilianLayout({ children }: { children: React.ReactNode }) {
  return <PublicLayout locale="pt-BR">{children}</PublicLayout>;
}

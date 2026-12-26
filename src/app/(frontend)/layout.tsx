import { PublicLayout, publicMetadata } from '@/components/public-layout';

export const metadata = publicMetadata('en');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <PublicLayout locale="en">{children}</PublicLayout>;
}

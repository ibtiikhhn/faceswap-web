import { PublicLayout, publicMetadata } from '@/components/public-layout';
import './japanese.css';

export const metadata = publicMetadata('ja');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PublicLayout locale="ja">{children}</PublicLayout>;
}

import { SignIn } from '@/components/pt-br/sign-in';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata('Entrar no SwapThisFace', 'Entre com o Google para continuar no editor e gerenciar seus créditos.', localizedPath('login', 'pt-BR')),
  robots: { index: false, follow: false },
};

export default SignIn;

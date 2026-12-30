import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import Home, {metadata as home} from '@/app/ja/page';
import Guide, {metadata as guide} from '@/app/ja/how-to-swap-faces/page';
import Editor, {metadata as editor} from '@/app/ja/face-swap/page';
import Apps, {metadata as apps} from '@/app/ja/best-face-swap-apps/page';
import { swapErrorDetails } from '@/components/swap-error';
import { ApiError } from '@/components/api-client';

vi.mock('@/components/account-provider', () => ({useAccount: () => ({account:null, loading:true, error:''})}));

it('serves Japanese search copy, visible FAQs and self canonicals before hydration', async () => {
  const pages = [
    [home, createElement(Home), 'AI顔入れ替え', 'WebPage'],
    [editor, await Editor({searchParams: Promise.resolve({template:'city'})}), '写真の顔をAIで入れ替える', 'WebApplication'],
    [guide, createElement(Guide), '写真の顔を入れ替える方法', 'Article'],
    [apps, createElement(Apps), '顔入れ替えアプリ', 'Article'],
  ] as const;
  expect(new Set(pages.map(([meta]) => meta.description)).size).toBe(4);
  for (const [meta, element, keyword, type] of pages) {
    const html = renderToStaticMarkup(element);
    expect(meta.title).toMatchObject({absolute: expect.stringContaining(keyword)});
    expect(meta.openGraph?.locale).toBe('ja_JP');
    expect(meta.alternates?.canonical).toEqual(meta.alternates?.languages?.ja);
    expect(meta.alternates?.canonical).not.toContain('?');
    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html).toContain('<h1>' + keyword);
    const [main, faq] = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1])['@graph'];
    expect(main).toMatchObject({'@type':type, inLanguage:'ja', url:meta.alternates?.canonical});
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4);
    for (const question of faq.mainEntity) {
      expect(html).toContain('<summary>' + question.name + '</summary>');
      expect(html).toContain('<p>' + question.acceptedAnswer.text + '</p>');
    }
  }
});

it('warns Japanese visitors before resubmitting an uncertain job', () => {
  const failure = swapErrorDetails(new ApiError('Timeout', 'processing_timeout'), 'ja');
  expect(failure.message).toContain('履歴');
  expect(failure.canRetry).toBe(false);
});

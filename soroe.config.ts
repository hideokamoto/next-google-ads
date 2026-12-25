import { defineConfig } from '@soroe/soroe';

export default defineConfig({
  title: 'next-google-ads',
  // Not the Next.js preset: its next/script loads the real AdSense script, and
  // it takes precedence over `mocks`. This library uses nothing else of Next.js.
  renderer: 'react',
  mocks: ['next/script'],
  // Outside src/, which is published to npm.
  stories: ['stories/**/*.stories.tsx'],
  docs: ['stories/**/*.md'],
  storySort: {
    order: [
      'Introduction',
      'GoogleAdsense',
      'NextGoogleAdsenseScript',
      'GoogleAdsenseWidget',
      'InArticleAd',
      'InFeedAd',
      'MultiplexAd',
      'AutoAdsScript',
      'AnchorAd',
    ],
  },
});

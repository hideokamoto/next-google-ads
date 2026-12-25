import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { InArticleAd } from '../src';

/**
 * An ad slot that sits between the paragraphs of an article.
 */
const meta = {
  component: InArticleAd,
  args: { client: 'ca-pub-0000000000000000', slot: '1234567890' },
} satisfies Meta<typeof InArticleAd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const slot = canvasElement.querySelector('ins');
    await expect(slot).toHaveAttribute('data-ad-format', 'fluid');
    await expect(slot).toHaveAttribute('data-ad-layout', 'in-article');
  },
};

export const InAnArticle: Story = {
  render: args => (
    <article style={{ maxWidth: 640, lineHeight: 1.7 }}>
      <p>The first paragraph of the article, before the ad.</p>
      <InArticleAd {...args} />
      <p>The next paragraph, after the ad.</p>
    </article>
  ),
};

export const NonPersonalized: Story = {
  args: { npaMode: true },
  play: async ({ canvasElement }) => {
    const [flag, slot] = canvasElement.querySelectorAll('.next-script, ins');
    await expect(flag).toHaveTextContent('requestNonPersonalizedAds=1');
    await expect(slot).toHaveClass('adsbygoogle');
  },
};

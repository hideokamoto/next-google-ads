import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { MultiplexAd } from '../src';

/**
 * A grid of ads, usually placed next to related articles.
 */
const meta = {
  component: MultiplexAd,
  args: { client: 'ca-pub-0000000000000000', slot: '1234567890' },
} satisfies Meta<typeof MultiplexAd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const slot = canvasElement.querySelector('ins');
    await expect(slot).toHaveAttribute('data-ad-format', 'autorelaxed');
  },
};

export const NonPersonalized: Story = {
  args: { npaMode: true },
  play: async ({ canvasElement }) => {
    const [flag, slot] = canvasElement.querySelectorAll('.next-script, ins');
    await expect(flag).toHaveTextContent('requestNonPersonalizedAds=1');
    await expect(slot).toHaveClass('adsbygoogle');
  },
};

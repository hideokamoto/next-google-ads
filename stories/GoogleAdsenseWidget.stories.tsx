import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { GoogleAdsenseWidget } from '../src';

/**
 * The ad slot without the script. Load the script once with
 * `NextGoogleAdsenseScript`.
 */
const meta = {
  component: GoogleAdsenseWidget,
  args: { client: 'ca-pub-0000000000000000', slot: '1234567890' },
} satisfies Meta<typeof GoogleAdsenseWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const slot = canvasElement.querySelector('ins');
    await expect(slot).toHaveAttribute(
      'data-ad-client',
      'ca-pub-0000000000000000'
    );
    await expect(slot).toHaveAttribute('data-ad-slot', '1234567890');
    await expect(slot).toHaveAttribute('data-ad-format', 'auto');
  },
};

export const Rectangle: Story = {
  args: {
    format: 'rectangle',
    style: { display: 'block', width: 336, height: 280 },
  },
};

export const Vertical: Story = {
  args: {
    format: 'vertical',
    style: { display: 'block', width: 160, height: 600 },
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

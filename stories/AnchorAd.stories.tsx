import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { AnchorAd } from '../src';

/**
 * An ad slot with anchor attributes.
 *
 * **AdSense does not document this kind of ad unit.** Anchor ads are part of Auto
 * ads: load `AutoAdsScript` and set their position in your
 * [AdSense account](https://support.google.com/adsense/answer/9305577).
 */
const meta = {
  component: AnchorAd,
  args: { client: 'ca-pub-0000000000000000', slot: '1234567890' },
} satisfies Meta<typeof AnchorAd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const slot = canvasElement.querySelector('ins');
    await expect(slot).toHaveAttribute('data-ad-format', 'anchor');
    await expect(slot).toHaveAttribute('data-anchor-position', 'bottom');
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

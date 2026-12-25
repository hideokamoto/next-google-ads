import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { NextGoogleAdsenseScript } from '../src';

/**
 * The AdSense script without an ad slot. Combine it with `GoogleAdsenseWidget` or
 * one of the other slot components.
 */
const meta = {
  component: NextGoogleAdsenseScript,
  args: { client: 'ca-pub-0000000000000000' },
} satisfies Meta<typeof NextGoogleAdsenseScript>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const script = canvasElement.querySelector('.next-script');
    await expect(script).toHaveTextContent('/pagead/js/adsbygoogle.js');
  },
};

export const NonPersonalized: Story = {
  args: { npaMode: true },
  play: async ({ canvasElement }) => {
    const [flag, script] = canvasElement.querySelectorAll('.next-script, ins');
    await expect(flag).toHaveTextContent('requestNonPersonalizedAds=1');
    await expect(script).toHaveTextContent('/pagead/js/adsbygoogle.js');
  },
};

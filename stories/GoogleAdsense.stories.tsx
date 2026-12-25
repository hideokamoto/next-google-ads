import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { GoogleAdsense } from '../src';

/**
 * A display ad: loads the AdSense script and renders the ad slot.
 *
 * This is also the default export of the package.
 */
const meta = {
  component: GoogleAdsense,
  args: { client: 'ca-pub-0000000000000000', slot: '1234567890' },
} satisfies Meta<typeof GoogleAdsense>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const [script, slot] = canvasElement.querySelectorAll('.next-script, ins');
    await expect(script).toHaveTextContent('/pagead/js/adsbygoogle.js');
    await expect(slot).toHaveAttribute('data-ad-slot', '1234567890');
  },
};

/** Fills the width of its container instead of the default 728 x 90. */
export const Responsive: Story = {
  args: { responsive: 'true', style: { display: 'block' } },
};

export const NonPersonalized: Story = {
  args: { npaMode: true },
  play: async ({ canvasElement }) => {
    const [flag, script] = canvasElement.querySelectorAll('.next-script, ins');
    await expect(flag).toHaveTextContent('requestNonPersonalizedAds=1');
    await expect(script).toHaveTextContent('/pagead/js/adsbygoogle.js');
  },
};

/** Marks the requests as tests while you develop. */
export const TestMode: Story = { args: { adTest: 'on' } };

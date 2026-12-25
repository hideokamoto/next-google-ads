import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { AutoAdsScript } from '../src';

/**
 * The AdSense script for Auto ads, where AdSense picks the placements.
 *
 * Choose the formats, ad load and page exclusions in your AdSense account: the
 * `adDensity`, `enableAdIntents` and `pageExclusions` options have no effect.
 */
const meta = {
  component: AutoAdsScript,
  args: { client: 'ca-pub-0000000000000000', config: { enableAutoAds: true } },
} satisfies Meta<typeof AutoAdsScript>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Sets the Consent Mode v2 defaults before the ad script loads. */
export const ConsentMode: Story = {
  args: {
    consentMode: {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    },
  },
  play: async ({ canvasElement }) => {
    const [consent, script] = canvasElement.querySelectorAll('.next-script');
    await expect(consent).toHaveTextContent('"ad_user_data":"denied"');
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

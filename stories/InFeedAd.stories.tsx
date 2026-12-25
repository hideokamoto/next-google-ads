import type { Meta, StoryObj } from '@soroe/soroe';
import { expect } from '@soroe/soroe/test';

import { InFeedAd } from '../src';

/**
 * An ad slot for lists and feeds. Copy `layoutKey` from the ad unit in your
 * AdSense account.
 */
const meta = {
  component: InFeedAd,
  args: {
    client: 'ca-pub-0000000000000000',
    slot: '1234567890',
    layoutKey: '-fb+5w+4e-db+86',
  },
} satisfies Meta<typeof InFeedAd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const slot = canvasElement.querySelector('ins');
    await expect(slot).toHaveAttribute('data-ad-format', 'fluid');
    await expect(slot).toHaveAttribute('data-ad-layout-key', '-fb+5w+4e-db+86');
  },
};

export const InAFeed: Story = {
  render: args => (
    <ul style={{ maxWidth: 640, padding: 0, listStyle: 'none' }}>
      <li>First post</li>
      <li>Second post</li>
      <li>
        <InFeedAd {...args} />
      </li>
      <li>Third post</li>
    </ul>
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

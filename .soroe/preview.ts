import type { Preview } from '@soroe/soroe';

import './preview.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  // Fails every story if the stand-in for next/script stops being used.
  afterEach: () => {
    if (document.querySelector('script[src*="googlesyndication.com"]')) {
      throw new Error('The catalog loaded the real AdSense script');
    }
  },
};

export default preview;

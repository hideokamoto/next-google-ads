import { act, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AnchorAd,
  AutoAdsScript,
  GoogleAdsense,
  GoogleAdsenseWidget,
  InArticleAd,
  InFeedAd,
  MultiplexAd,
  NextGoogleAdsenseScript,
} from '../src';

// Mock next/script
vi.mock('next/script', () => ({
  default: vi.fn(({ children, onLoad, dangerouslySetInnerHTML, ...props }) => {
    // Simulate script loading
    if (onLoad) {
      setTimeout(() => {
        onLoad();
      }, 0);
    }
    // Convert React props to HTML attributes
    const htmlProps: Record<string, string> = {};
    Object.entries(props).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // Convert camelCase to kebab-case for data attributes
        if (key.startsWith('data-')) {
          htmlProps[key] = String(value);
        } else if (key === 'crossOrigin') {
          htmlProps.crossorigin = String(value);
        } else {
          htmlProps[key] = String(value);
        }
      }
    });
    // Handle dangerouslySetInnerHTML
    if (dangerouslySetInnerHTML?.__html) {
      return (
        <script
          {...htmlProps}
          dangerouslySetInnerHTML={dangerouslySetInnerHTML}
        />
      );
    }
    return <script {...htmlProps}>{children}</script>;
  }),
}));

// AdSense reads this page-wide flag, not an attribute, so it has to be set
// before the ad script runs: https://support.google.com/adsense/answer/9042142
const findNpaScript = (root: Element) =>
  root.querySelector('script[id="google-adsense-npa"]');

const expectNpaRequested = (root: Element) => {
  expect(findNpaScript(root)?.innerHTML).toContain(
    'requestNonPersonalizedAds=1'
  );
};

describe('GoogleAdsenseWidget', () => {
  it('renders with required props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<GoogleAdsenseWidget client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  it('applies default values', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<GoogleAdsenseWidget client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('auto');
    expect(findNpaScript(div)).toBeNull();
    expect(ins?.getAttribute('data-full-width-responsive')).toBe('false');

    act(() => {
      root.unmount();
    });
  });

  it('applies optional props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <GoogleAdsenseWidget
          client="ca-pub-123"
          slot="123456"
          className="custom-class"
          style={{ width: '300px' }}
          layout="in-article"
          layoutKey="key123"
          format="fluid"
          responsive="true"
          adTest="on"
          adChannel="channel1"
        />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins?.className).toContain('custom-class');
    expect(ins?.className).toContain('adsbygoogle');
    expect(ins?.getAttribute('data-ad-layout')).toBe('in-article');
    expect(ins?.getAttribute('data-ad-layout-key')).toBe('key123');
    expect(ins?.getAttribute('data-ad-format')).toBe('fluid');
    expect(ins?.getAttribute('data-full-width-responsive')).toBe('true');
    expect(ins?.getAttribute('data-adtest')).toBe('on');
    expect(ins?.getAttribute('data-ad-channel')).toBe('channel1');

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <GoogleAdsenseWidget client="ca-pub-123" slot="123456" npaMode />
      );
    });

    expectNpaRequested(div);

    act(() => {
      root.unmount();
    });
  });
});

describe('InArticleAd', () => {
  it('renders with required props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<InArticleAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  it('sets correct format and layout', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<InArticleAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('fluid');
    expect(ins?.getAttribute('data-ad-layout')).toBe('in-article');

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<InArticleAd client="ca-pub-123" slot="123456" npaMode />);
    });

    expectNpaRequested(div);

    act(() => {
      root.unmount();
    });
  });

  it('applies className and style', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <InArticleAd
          client="ca-pub-123"
          slot="123456"
          className="custom-class"
          style={{ margin: '10px' }}
        />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins?.className).toContain('custom-class');
    expect(ins?.className).toContain('adsbygoogle');

    act(() => {
      root.unmount();
    });
  });
});

describe('InFeedAd', () => {
  it('renders with required props including layoutKey', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <InFeedAd client="ca-pub-123" slot="123456" layoutKey="key123" />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');
    expect(ins?.getAttribute('data-ad-layout-key')).toBe('key123');

    act(() => {
      root.unmount();
    });
  });

  it('sets correct format and layout', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <InFeedAd client="ca-pub-123" slot="123456" layoutKey="key123" />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('fluid');
    expect(ins?.getAttribute('data-ad-layout')).toBe('in-feed');

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <InFeedAd
          client="ca-pub-123"
          slot="123456"
          layoutKey="key123"
          npaMode
        />
      );
    });

    expectNpaRequested(div);

    act(() => {
      root.unmount();
    });
  });
});

describe('MultiplexAd', () => {
  it('renders with required props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<MultiplexAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  it('applies default format', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<MultiplexAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('autorelaxed');

    act(() => {
      root.unmount();
    });
  });

  it('applies custom format', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <MultiplexAd client="ca-pub-123" slot="123456" format="autorelaxed" />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('autorelaxed');

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<MultiplexAd client="ca-pub-123" slot="123456" npaMode />);
    });

    expectNpaRequested(div);

    act(() => {
      root.unmount();
    });
  });
});

describe('AnchorAd', () => {
  it('renders with required props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AnchorAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  it('applies default values', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AnchorAd client="ca-pub-123" slot="123456" />);
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-ad-format')).toBe('anchor');
    expect(ins?.getAttribute('data-anchor-position')).toBe('bottom');
    expect(ins?.getAttribute('data-collapsible')).toBe('true');

    act(() => {
      root.unmount();
    });
  });

  it('applies position and collapsible props', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <AnchorAd
          client="ca-pub-123"
          slot="123456"
          position="top"
          collapsible={false}
        />
      );
    });

    const ins = div.querySelector('ins');
    expect(ins?.getAttribute('data-anchor-position')).toBe('top');
    expect(ins?.getAttribute('data-collapsible')).toBe('false');

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AnchorAd client="ca-pub-123" slot="123456" npaMode />);
    });

    expectNpaRequested(div);

    act(() => {
      root.unmount();
    });
  });
});

describe('AutoAdsScript', () => {
  beforeEach(() => {
    window.adsbygoogle = [];
  });

  afterEach(() => {
    window.adsbygoogle = [];
  });

  it('returns null when client is not provided', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AutoAdsScript client="" />);
    });

    expect(div.firstChild).toBeNull();

    act(() => {
      root.unmount();
    });
  });

  it('renders Script component with client', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AutoAdsScript client="ca-pub-123" />);
    });

    const script = div.querySelector('script[id="google-adsense-auto"]');
    expect(script).toBeTruthy();
    expect(script?.getAttribute('data-ad-client')).toBe('ca-pub-123');

    act(() => {
      root.unmount();
    });
  });

  it('renders Consent Mode v2 script when consentMode is provided', () => {
    const consentMode = {
      ad_storage: 'granted' as const,
      analytics_storage: 'granted' as const,
    };
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <AutoAdsScript client="ca-pub-123" consentMode={consentMode} />
      );
    });

    const consentScript = div.querySelector(
      'script[id="google-consent-mode-v2"]'
    );
    expect(consentScript).toBeTruthy();

    act(() => {
      root.unmount();
    });
  });

  // The script turns Auto ads on by itself. AdSense rejects a second request with
  // "Only one 'enable_page_level_ads' allowed per page".
  it('does not ask for Auto ads a second time', async () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <AutoAdsScript client="ca-pub-123" config={{ enableAutoAds: true }} />
      );
    });

    // Wait for onLoad to be called
    await new Promise(resolve => setTimeout(resolve, 10));

    expect(window.adsbygoogle).toHaveLength(0);

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<AutoAdsScript client="ca-pub-123" npaMode />);
    });

    const script = div.querySelector('script[id="google-adsense-auto"]');
    expectNpaRequested(div);
    expect(script?.previousElementSibling).toBe(findNpaScript(div));

    act(() => {
      root.unmount();
    });
  });
});

describe('NextGoogleAdsenseScript', () => {
  beforeEach(() => {
    window.adsbygoogle = [];
  });

  afterEach(() => {
    window.adsbygoogle = [];
  });

  it('returns null when client is not provided', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<NextGoogleAdsenseScript client="" />);
    });

    expect(div.firstChild).toBeNull();

    act(() => {
      root.unmount();
    });
  });

  it('renders Script component with client', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<NextGoogleAdsenseScript client="ca-pub-123" />);
    });

    const script = div.querySelector('script[id="google-adsense"]');
    expect(script).toBeTruthy();
    expect(script?.getAttribute('data-ad-client')).toBe('ca-pub-123');

    act(() => {
      root.unmount();
    });
  });

  it('leaves the ad requests to the ad slots', async () => {
    window.adsbygoogle = [];
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<NextGoogleAdsenseScript client="ca-pub-123" />);
    });
    // The mock calls onLoad after a timeout.
    await new Promise(resolve => setTimeout(resolve, 10));

    expect(window.adsbygoogle).toEqual([]);

    act(() => {
      root.unmount();
    });
  });

  it('applies crossOrigin correctly', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<NextGoogleAdsenseScript client="ca-pub-123" crossOrigin />);
    });

    const script = div.querySelector('script[id="google-adsense"]');
    expect(script?.getAttribute('crossorigin')).toBe('anonymous');

    act(() => {
      root.unmount();
    });
  });

  it('does not set crossOrigin when crossOrigin is false', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <NextGoogleAdsenseScript client="ca-pub-123" crossOrigin={false} />
      );
    });

    const script = div.querySelector('script[id="google-adsense"]');
    expect(script?.getAttribute('crossorigin')).toBeNull();

    act(() => {
      root.unmount();
    });
  });

  it('requests non-personalized ads when npaMode is true', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<NextGoogleAdsenseScript client="ca-pub-123" npaMode />);
    });

    const script = div.querySelector('script[id="google-adsense"]');
    expectNpaRequested(div);
    expect(script?.previousElementSibling).toBe(findNpaScript(div));

    act(() => {
      root.unmount();
    });
  });
});

describe('GoogleAdsense', () => {
  beforeEach(() => {
    window.adsbygoogle = [];
  });

  afterEach(() => {
    window.adsbygoogle = [];
  });

  it('renders both NextGoogleAdsenseScript and GoogleAdsenseWidget', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(<GoogleAdsense client="ca-pub-123" slot="123456" />);
    });

    const script = div.querySelector('script[id="google-adsense"]');
    const ins = div.querySelector('ins');

    expect(findNpaScript(div)).toBeNull();
    expect(script).toBeTruthy();
    expect(ins).toBeTruthy();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-123');
    expect(ins?.getAttribute('data-ad-slot')).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  it('passes props correctly to child components', () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    act(() => {
      root.render(
        <GoogleAdsense
          client="ca-pub-123"
          slot="123456"
          npaMode
          className="custom-class"
        />
      );
    });

    const script = div.querySelector('script[id="google-adsense"]');
    const ins = div.querySelector('ins');

    expectNpaRequested(div);
    expect(script?.previousElementSibling).toBe(findNpaScript(div));
    expect(ins?.className).toContain('custom-class');

    act(() => {
      root.unmount();
    });
  });
});

// AdSense fills one slot per push.
describe('ad requests', () => {
  const ad = { client: 'ca-pub-123', slot: '123456' };
  const slots = {
    GoogleAdsense: <GoogleAdsense {...ad} />,
    GoogleAdsenseWidget: <GoogleAdsenseWidget {...ad} />,
    InArticleAd: <InArticleAd {...ad} />,
    InFeedAd: <InFeedAd {...ad} layoutKey="-fb+5w" />,
    MultiplexAd: <MultiplexAd {...ad} />,
    AnchorAd: <AnchorAd {...ad} />,
  };
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    window.adsbygoogle = [];
    root = createRoot(document.createElement('div'));
  });

  afterEach(async () => {
    act(() => {
      root.unmount();
    });
    // The mock calls onLoad after a timeout.
    await new Promise(resolve => setTimeout(resolve, 10));
    window.adsbygoogle = [];
  });

  it.each(Object.entries(slots))('%s requests one ad', async (_, element) => {
    act(() => {
      root.render(element);
    });
    await new Promise(resolve => setTimeout(resolve, 10));

    expect(window.adsbygoogle).toEqual([{}]);
  });

  it('requests one ad for each slot on the page', () => {
    act(() => {
      root.render(
        Object.entries(slots).map(([name, el]) => <div key={name}>{el}</div>)
      );
    });

    expect(window.adsbygoogle).toHaveLength(6);
  });

  it('requests an ad only for the new slot when one is added', () => {
    act(() => {
      root.render([<InArticleAd key="a" {...ad} />]);
    });
    act(() => {
      root.render([
        <InArticleAd key="a" {...ad} />,
        <InArticleAd key="b" {...ad} />,
      ]);
    });

    expect(window.adsbygoogle).toHaveLength(2);
  });

  it('requests one ad when Strict Mode runs effects twice', () => {
    act(() => {
      root.render(<StrictMode>{slots.InArticleAd}</StrictMode>);
    });

    expect(window.adsbygoogle).toEqual([{}]);
  });

  it('logs an error from AdSense instead of breaking the page', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('No slot size for availableWidth=0');
    window.adsbygoogle = {
      push: () => {
        throw error;
      },
    } as unknown as typeof window.adsbygoogle;

    act(() => {
      root.render(slots.InArticleAd);
    });

    expect(log).toHaveBeenCalledWith('AdSense error:', error);
    log.mockRestore();
  });
});

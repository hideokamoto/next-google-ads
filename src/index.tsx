import Script from 'next/script';
import {
  type ComponentProps,
  type CSSProperties,
  type FC,
  useEffect,
  useRef,
} from 'react';

interface WindowWithAdsbygoogle extends Window {
  adsbygoogle?: Array<Record<string, unknown>>;
}

declare const window: WindowWithAdsbygoogle;

// Consent Mode v2 types (2024 GDPR requirement)
export type ConsentModeV2 = {
  ad_storage?: 'granted' | 'denied';
  analytics_storage?: 'granted' | 'denied';
  ad_user_data?: 'granted' | 'denied';
  ad_personalization?: 'granted' | 'denied';
};

// Auto Ads configuration (2024 feature)
export type AutoAdsConfig = {
  /** No effect. Loading the script turns Auto ads on. */
  enableAutoAds?: boolean;
  /** No effect. Set page exclusions in your AdSense account. */
  pageExclusions?: string[];
  /** No effect. Set the ad load in your AdSense account. */
  adDensity?: 'low' | 'medium' | 'high';
  /** No effect. Turn ad intents on in your AdSense account. */
  enableAdIntents?: boolean;
};

// Anchor positioning (2024 feature)
export type AnchorPosition = 'top' | 'bottom' | 'both';

export type GoogleAdsenseProps = {
  className?: string;
  style?: CSSProperties;
  client: string;
  slot: string;
  layout?: string;
  layoutKey?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal';
  responsive?: string;
  path?: string;
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
  // Ad test mode
  adTest?: 'on' | 'off';
  // Channel for tracking
  adChannel?: string;
};

// In-Article Ads (modern format)
export type InArticleAdProps = {
  className?: string;
  style?: CSSProperties;
  client: string;
  slot: string;
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
};

// In-Feed Ads (modern format)
export type InFeedAdProps = {
  className?: string;
  style?: CSSProperties;
  client: string;
  slot: string;
  layoutKey: string;
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
};

// Multiplex Ads (modern format)
export type MultiplexAdProps = {
  className?: string;
  style?: CSSProperties;
  client: string;
  slot: string;
  format?: 'autorelaxed';
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
};

// Anchor Ad Props (2024 feature)
export type AnchorAdProps = {
  client: string;
  slot: string;
  /** Not documented by AdSense. Set the position in your AdSense account. */
  position?: AnchorPosition;
  /** Not documented by AdSense. */
  collapsible?: boolean;
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
};

// Auto Ads Props (2024 major feature)
export type AutoAdsProps = {
  client: string;
  /** No effect. Choose the Auto ads settings in your AdSense account. */
  config?: AutoAdsConfig;
  consentMode?: ConsentModeV2;
  /**
   * Request non-personalized ads. AdSense applies this to the whole page, not
   * to one unit, so set it where the ad script is loaded too.
   */
  npaMode?: boolean;
};

// AdSense reads this flag from the page, not from an attribute, when it sends
// an ad request: https://support.google.com/adsense/answer/9042142
// next/script runs an inline script once per id, as soon as it mounts, so
// rendering this before the ad script sets the flag in time.
const NonPersonalizedAdsFlag: FC = () => (
  <Script
    id="google-adsense-npa"
    strategy="afterInteractive"
    dangerouslySetInnerHTML={{
      __html:
        '(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;',
    }}
  />
);

// AdSense fills one slot per push, so each slot asks for its own ad. A push made
// before the ad script loads waits in the array.
const AdSlot: FC<ComponentProps<'ins'>> = props => {
  // Strict Mode runs effects twice, and AdSense rejects a push without an empty slot.
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return <ins {...props} />;
};

export const GoogleAdsenseWidget: FC<GoogleAdsenseProps> = ({
  className = '',
  style = {
    display: 'block',
    width: '728px',
    height: '90px',
  },
  format = 'auto',
  layout = '',
  layoutKey = '',
  responsive = 'false',
  client,
  slot,
  npaMode = false,
  adTest,
  adChannel,
}) => {
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <AdSlot
        className={`${className} adsbygoogle`}
        style={style}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-layout={layout}
        data-ad-layout-key={layoutKey}
        data-ad-format={format}
        data-full-width-responsive={responsive}
        data-adtest={adTest}
        data-ad-channel={adChannel}
      />
    </>
  );
};

// In-Article Ads Component (Modern format for content)
export const InArticleAd: FC<InArticleAdProps> = ({
  className = '',
  style = { display: 'block', textAlign: 'center' },
  client,
  slot,
  npaMode = false,
}) => {
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <AdSlot
        className={`${className} adsbygoogle`}
        style={style}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="fluid"
        data-ad-layout="in-article"
      />
    </>
  );
};

// In-Feed Ads Component (Modern format for feeds/lists)
export const InFeedAd: FC<InFeedAdProps> = ({
  className = '',
  style = { display: 'block' },
  client,
  slot,
  layoutKey,
  npaMode = false,
}) => {
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <AdSlot
        className={`${className} adsbygoogle`}
        style={style}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="fluid"
        data-ad-layout="in-feed"
        data-ad-layout-key={layoutKey}
      />
    </>
  );
};

// Multiplex Ads Component (Modern format for related content)
export const MultiplexAd: FC<MultiplexAdProps> = ({
  className = '',
  style = { display: 'block' },
  client,
  slot,
  format = 'autorelaxed',
  npaMode = false,
}) => {
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <AdSlot
        className={`${className} adsbygoogle`}
        style={style}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
      />
    </>
  );
};

// Anchor Ad Component (2024 feature - collapsible mobile ads)
export const AnchorAd: FC<AnchorAdProps> = ({
  client,
  slot,
  position = 'bottom',
  collapsible = true,
  npaMode = false,
}) => {
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <AdSlot
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="anchor"
        data-anchor-position={position}
        data-collapsible={collapsible ? 'true' : 'false'}
      />
    </>
  );
};

// Auto Ads Script Component (2024 major feature)
export const AutoAdsScript: FC<AutoAdsProps> = ({
  client,
  consentMode,
  npaMode = false,
}) => {
  if (!client) return null;

  return (
    <>
      {consentMode && (
        <Script
          id="google-consent-mode-v2"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', ${JSON.stringify(consentMode)});
            `,
          }}
        />
      )}
      {npaMode && <NonPersonalizedAdsFlag />}
      <Script
        id="google-adsense-auto"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
        data-ad-client={client}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  );
};

export const NextGoogleAdsenseScript: FC<
  Pick<GoogleAdsenseProps, 'client' | 'npaMode'> & {
    crossOrigin?: boolean;
  }
> = ({ client, npaMode = false, crossOrigin = true }) => {
  if (!client) return null;
  return (
    <>
      {npaMode && <NonPersonalizedAdsFlag />}
      <Script
        id="google-adsense"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
        data-ad-client={client}
        strategy="afterInteractive"
        crossOrigin={crossOrigin ? 'anonymous' : undefined}
      />
    </>
  );
};

export const GoogleAdsense: FC<GoogleAdsenseProps> = props => {
  return (
    <>
      <NextGoogleAdsenseScript client={props.client} npaMode={props.npaMode} />
      <GoogleAdsenseWidget {...props} />
    </>
  );
};

export default GoogleAdsense;

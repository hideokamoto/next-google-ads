# next-google-ads

Google AdSense components for Next.js.

```sh
npm install next-google-ads
```

## How to read this catalog

No ads are loaded here. AdSense only serves ads to approved sites, so each page
shows what the component puts on yours:

- **Yellow box**: the ad slot, an `<ins class="adsbygoogle">` that AdSense fills.
- **Blue box**: a script that the component loads with `next/script`.

Change the props under each example to see the output change. The catalog does not
show whether AdSense accepts a setting: check that on your own site.

## Which component to use

| Component                 | Script | Ad slot |
| ------------------------- | ------ | ------- |
| `GoogleAdsense`           | yes    | yes     |
| `NextGoogleAdsenseScript` | yes    | no      |
| `AutoAdsScript`           | yes    | no      |
| `GoogleAdsenseWidget`     | no     | yes     |
| `InArticleAd`             | no     | yes     |
| `InFeedAd`                | no     | yes     |
| `MultiplexAd`             | no     | yes     |
| `AnchorAd`                | no     | yes     |

The source and the full guide are on
[GitHub](https://github.com/hideokamoto/next-google-ads).

// Only the ad's landing hosts (and mitm.it, for installing the mitmproxy certificate) go through mitmproxy
// on the Mac (ttchain ad); everything else, TikTok's own traffic included, connects directly.
function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, "tinyurl.com") || host == "tinyurl.com" ||
      dnsDomainIs(host, ".myshopify.com") || host == "mitm.it") return "PROXY 192.168.64.1:8899";
  return "DIRECT";
}

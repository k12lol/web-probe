// ttchain ad: web traffic goes through mitmproxy on the Mac so any ad's landing page can be swapped.
// TikTok/ByteDance, Apple, local addresses and the test chain's own hosts connect directly.
function FindProxyForURL(url, host) {
  var direct = ["tiktok.com", "tiktokv.com", "tiktokv.us", "tiktokw.us", "tiktokcdn.com", "tiktokcdn-us.com",
    "tiktokcdn-eu.com", "tiktokglobalshop.com", "tiktok-minis.us", "tiktok-minis.com", "tiktokminis.us",
    "ibytedtos.com", "ibyteimg.com", "byteoversea.com", "byteintl.net", "bytedance.com", "ttwstatic.com",
    "ttlstatic.com", "oecstatic.com", "muscdn.com", "musical.ly", "apple.com", "icloud.com", "mzstatic.com",
    "tiktoklinksafety.us", "tiktoklinksafety.com", "tiktok.us", "github.io", "doubleclick.net"];
  if (isPlainHostName(host) || shExpMatch(host, "*.local") || /^[0-9.]+$/.test(host)) return "DIRECT";
  for (var i = 0; i < direct.length; i++) {
    if (host == direct[i] || dnsDomainIs(host, "." + direct[i])) return "DIRECT";
  }
  return "PROXY 192.168.64.1:8899; DIRECT";  // direct when ttchain ad is not running
}

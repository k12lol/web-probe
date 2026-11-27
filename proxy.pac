// Only tinyurl.com goes through Burp on the Mac; everything else connects directly.
function FindProxyForURL(url, host) {
  if (dnsDomainIs(host, "tinyurl.com") || host == "tinyurl.com") return "PROXY 192.168.64.1:8080";
  return "DIRECT";
}

export function isHlsSource(url: string) {
  return /\.m3u8(?:$|[?#])/i.test(url);
}

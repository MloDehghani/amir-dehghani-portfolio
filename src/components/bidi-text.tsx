const LATIN_SOURCE =
  String.raw`(?:\.[A-Za-z]|[A-Za-z0-9])[A-Za-z0-9+#./_-]*(?:[ \t]+(?:\.[A-Za-z]|[A-Za-z0-9])[A-Za-z0-9+#./_-]*)*`;
const SPLIT = new RegExp(`(${LATIN_SOURCE})`, "g");
const IS_LATIN = new RegExp(`^${LATIN_SOURCE}$`);

export function BidiText({ text }: { text: string }) {
  const parts = text.split(SPLIT);

  return parts.map((part, index) => {
    if (!part) return null;
    if (IS_LATIN.test(part)) {
      return (
        <bdi key={`${index}-${part}`} dir="ltr">
          {part}
        </bdi>
      );
    }
    return <span key={`${index}-${part}`}>{part}</span>;
  });
}

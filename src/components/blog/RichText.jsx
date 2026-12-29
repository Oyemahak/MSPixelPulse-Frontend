import { Link } from "react-router-dom";
import { isExternalHref, parseInline } from "./richText.js";

export default function RichText({ text }) {
  return parseInline(text).map((token, index) => {
    const key = `${token.type}-${index}`;
    if (token.type === "strong") return <strong key={key}>{token.value}</strong>;
    if (token.type === "link") {
      const link = isExternalHref(token.href) ? (
        <a key={key} href={token.href} target="_blank" rel="noopener noreferrer">
          {token.label}
        </a>
      ) : (
        <Link key={key} to={token.href}>
          {token.label}
        </Link>
      );
      return token.strong ? <strong key={key}>{link}</strong> : link;
    }
    return token.value;
  });
}

import DOMPurify from "dompurify";
import "./SafeHtml.css";

type SafeHtmlProps = {
	html: string;
	className?: string;
};

const ALLOWED_TAGS = ["p", "ul", "li", "br"];

function ensureBlockWrapped(html: string) {
	const trimmed = html.trim();
	return /^<(p|ul|ol)[\s>]/i.test(trimmed) ? trimmed : `<p>${trimmed}</p>`;
}

export function SafeHtml({ html, className }: SafeHtmlProps) {
	const clean = DOMPurify.sanitize(ensureBlockWrapped(html), { ALLOWED_TAGS });
	const classes = className ? `rich-text ${className}` : "rich-text";

	return (
		<div className={classes} dangerouslySetInnerHTML={{ __html: clean }} />
	);
}

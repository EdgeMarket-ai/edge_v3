import Icon from "./icon";

// Telegram's round badge (blue circle, white paper plane): "Continue with Telegram"
// in the Connect modal (user-provided SVG). The circle uses the --color-telegram
// token; the plane is drawn in the text colour, so give it `text-white`.
export default function TelegramBadgeIcon(props) {
  return (
    <Icon viewBox="0 0 48 48" strokeWidth={2.16} {...props}>
      <rect width="47.52" height="47.52" rx="23.76" stroke="none" className="fill-telegram" />
      <path d="M33.4799 12.9596L25.9199 34.5596L21.5999 24.8396L11.8799 20.5196L33.4799 12.9596Z" />
      <path d="M33.4801 12.9596L21.6001 24.8396" />
    </Icon>
  );
}

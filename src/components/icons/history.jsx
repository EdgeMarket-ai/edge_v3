import Icon from "./icon";

// Clock with rewind arrow (from history.svg); animates on hover.
export default function HistoryIcon({ className = "", ...props }) {
  return (
    <Icon viewBox="0 0 31 31" strokeWidth={2.52} className={`anim-hover ${className}`.trim()} {...props}>
      <path
        className="anim-history-ring"
        transform="translate(3.78012 3.78035)"
        pathLength="1"
        d="M0 11.34C0 13.5828 0.66508 15.7753 1.91113 17.6402C3.15719 19.505 4.92826 20.9585 7.00037 21.8168C9.07248 22.6751 11.3526 22.8997 13.5523 22.4621C15.7521 22.0245 17.7727 20.9445 19.3586 19.3586C20.9445 17.7727 22.0245 15.7521 22.4621 13.5523C22.8997 11.3526 22.6751 9.07248 21.8168 7.00037C20.9585 4.92826 19.505 3.15719 17.6402 1.91113C15.7753 0.66508 13.5828 0 11.34 0C8.16978 0.011926 5.1269 1.24894 2.8476 3.4524L0 6.3"
      />
      <path
        className="anim-history-arrow"
        transform="translate(3.78012 3.78035)"
        pathLength="1"
        d="M0 0V6.3H6.3"
      />
      <path transform="translate(15.1201 8.8207)" d="M0 0V6.3L5.04 8.82" />
    </Icon>
  );
}

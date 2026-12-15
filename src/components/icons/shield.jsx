import Icon from "./icon";

// `withCheck={false}` draws only the outline (the team emblem placeholder on
// market cards).
export default function ShieldIcon({ withCheck = true, ...props }) {
  return (
    <Icon viewBox="0 0 20 24" strokeWidth={1.95} {...props}>
      <path d="M9.64167 0.975006L18.3083 5.30834V11.8083C18.3083 17.225 15.0583 20.475 9.64167 22.6417C4.22501 20.475 0.975006 17.225 0.975006 11.8083V5.30834L9.64167 0.975006Z" />
      {withCheck ? <path d="M5.30835 11.8083L8.55835 15.0583L13.975 8.55833" /> : null}
    </Icon>
  );
}

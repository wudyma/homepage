// Original lettering for the homepage and the social preview.
export default function Wordmark({
  width = 626,
  fill = "currentColor",
}: {
  width?: number
  fill?: string
}) {
  return (
    <svg
      viewBox="0 0 626 110"
      width={width}
      height={(width * 110) / 626}
      fill={fill}
      aria-hidden="true"
    >
      <g transform="matrix(1 0 -.11 1 10 0)" fillRule="evenodd">
        <path d="M2 1H79V12L17 74H78V85H0V74L62 12H2Z" />
        <path d="M88 1H100V29Q107 20 122 20H132Q157 20 157 46V85H145V47Q145 31 129 31H117Q100 31 100 48V85H88Z" />
        <path d="M178 57Q178 75 195 75H230V85H194Q166 85 166 58V47Q166 20 193 20H207Q235 20 235 47V57ZM178 47H223Q223 30 206 30H195Q178 30 178 47Z" />
        <path d="M244 21H256V29Q263 20 278 20H288Q313 20 313 46V85H301V47Q301 31 285 31H273Q256 31 256 48V85H244Z" />
        <path d="M322 47Q322 20 349 20H393V82Q393 109 365 109H325V98H364Q381 98 381 82V81H349Q322 81 322 55ZM334 47V54Q334 70 350 70H381V31H350Q334 31 334 47Z" />
        <path d="M430 85V1H447L484 70L521 1H538V85H526V16L489 85H479L442 16V85Z" />
        <path d="M552 21H590Q617 21 617 46V85H568Q548 85 548 65Q548 45 570 45H605Q605 31 589 31H552ZM605 55H571Q560 55 560 65Q560 75 571 75H605Z" />
      </g>
    </svg>
  )
}

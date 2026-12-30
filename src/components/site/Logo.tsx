/** The US shield, redrawn from the printed logo. Replace the path if you have the original vector file. */
export const SHIELD = 'M346 0 692 82V520C692 650 600 700 346 806 92 700 0 650 0 520V82ZM346 58 50 120V520C50 620 132 650 346 748 560 650 642 620 642 520V120Z M86 148 158 132V516L244 580V182L220 184V122L318 103V696L180 632C110 598 86 570 86 505ZM368 103 604 148V302L530 272V205L444 190V300L604 378V520C604 575 575 600 530 625L368 698V440L444 460V588L530 535V428L368 345Z';

export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 692 806" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d={SHIELD} /></svg>
      <span>Urban Sports</span>
    </span>
  );
}

import { CASA_LISA } from "../../../lib/casa-lisa";

const FACE = "M40 37C39 40 39 43 40 46M60 36C61 39 61 43 60 46M31 56C36 70 63 71 69 55";
const FILLED_OUTLINE =
  "M49.7 1.6C58.4 1.6 68.6 4.4 76 9.2C83.4 13.9 90.5 22.1 94.1 30.1C97.6 38 98.7 48 97.5 56.6C96.3 65.2 92.3 75 86.6 81.6C81 88.1 72 93.5 63.7 95.9C55.4 98.4 45.2 98.6 36.9 96.2C28.6 93.7 19.5 87.7 13.8 81.2C8.2 74.7 4.3 65.6 2.9 57.1C1.6 48.6 2.2 38.1 5.7 30.2C9.2 22.2 16.7 14.2 24 9.4C31.4 4.7 41 1.6 49.7 1.6Z";
const EMPTY_OUTLINE =
  "M35.1 5.2C39.5 5.1 53.2 2.9 61.5 5C69.7 7.1 78.9 11.6 84.6 17.8C90.3 23.9 94.4 33.5 95.7 41.8C97 50.1 95.6 59.8 92.4 67.6C89.3 75.4 83.5 83.7 76.7 88.5C69.9 93.3 60.1 96.2 51.7 96.4C43.3 96.6 33.4 94.2 26.4 89.9C19.3 85.5 12.5 77.9 9.1 70.5C5.6 63 4.7 53.3 5.7 45.2C6.7 37.1 10.1 28.1 15.1 21.9C20.2 15.7 28.3 10.6 36 8C43.7 5.4 57 6.5 61.2 6.2";

type CasaLisaStampProps = {
  stamped: boolean;
  className: string;
};

export function CasaLisaStamp({ stamped, className }: CasaLisaStampProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {stamped ? (
        <>
          <path d={FILLED_OUTLINE} fill={CASA_LISA.color} />
          <path d={FACE} fill="none" stroke="#FDFCFA" strokeWidth="4.7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={EMPTY_OUTLINE} fill="none" stroke={CASA_LISA.color} strokeWidth="2.6" strokeLinecap="round" />
          <path d={FACE} fill="none" stroke={CASA_LISA.color} strokeOpacity="0.38" strokeWidth="4.7" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

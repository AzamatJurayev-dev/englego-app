import { AssetKey } from '@/src/types/domain';
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from 'react-native-svg';

type IllustrationProps = {
  size: number;
};

const letterStroke = '#7F98B0';
const letterStrokeSoft = '#91A7BC';

function LetterTileShell({
  fill,
  inner,
  glow,
}: {
  fill: string;
  inner: string;
  glow: string;
}) {
  return (
    <>
      <Rect x="12" y="12" width="96" height="96" rx="30" fill="rgba(255,255,255,0.68)" />
      <Rect x="18" y="18" width="84" height="84" rx="26" fill={fill} />
      <Rect x="18" y="18" width="84" height="20" rx="16" fill="rgba(255,255,255,0.24)" />
      <Rect x="26" y="26" width="68" height="68" rx="22" fill={inner} />
      <Rect x="32" y="32" width="56" height="56" rx="18" fill="rgba(255,255,255,0.24)" />
      <Circle cx="88" cy="32" r="8" fill="rgba(255,255,255,0.72)" />
      <Circle cx="36" cy="82" r="6" fill={glow} opacity="0.46" />
      <Path d="M78 78l4 7 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1 4-7Z" fill="rgba(255,255,255,0.32)" />
    </>
  );
}

function MascotSun({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="26" fill="#FFD166" />
      <Circle cx="50" cy="55" r="3.5" fill="#24324B" />
      <Circle cx="70" cy="55" r="3.5" fill="#24324B" />
      <Path d="M48 67c4 6 20 6 24 0" stroke="#24324B" strokeWidth="4" strokeLinecap="round" fill="none" />
      {[
        ['60', '10', '60', '28'],
        ['60', '92', '60', '110'],
        ['10', '60', '28', '60'],
        ['92', '60', '110', '60'],
        ['24', '24', '36', '36'],
        ['84', '84', '96', '96'],
        ['24', '96', '36', '84'],
        ['84', '36', '96', '24'],
      ].map(([x1, y1, x2, y2], index) => (
        <Path key={index} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#FF9F68" strokeWidth="6" strokeLinecap="round" />
      ))}
    </Svg>
  );
}

function AnimalsBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Ellipse cx="60" cy="70" rx="34" ry="28" fill="#C58B54" />
      <Circle cx="44" cy="42" r="14" fill="#C58B54" />
      <Circle cx="76" cy="42" r="14" fill="#C58B54" />
      <Circle cx="44" cy="42" r="7" fill="#EFC8A4" />
      <Circle cx="76" cy="42" r="7" fill="#EFC8A4" />
      <Ellipse cx="60" cy="72" rx="16" ry="12" fill="#F6DFC3" />
      <Circle cx="50" cy="67" r="3.5" fill="#24324B" />
      <Circle cx="70" cy="67" r="3.5" fill="#24324B" />
      <Path d="M54 78c2 3 10 3 12 0" stroke="#24324B" strokeWidth="3" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

function FruitBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M62 28c-6 0-24 10-24 34 0 20 13 34 30 34s30-14 30-34c0-22-17-34-36-34Z" fill="#FF6B6B" />
      <Path d="M59 24c-1-8 6-14 15-14" stroke="#7A4A2B" strokeWidth="5" strokeLinecap="round" />
      <Path d="M60 23c14-4 23 2 28 10-12 3-22 2-28-10Z" fill="#76C98C" />
      <Circle cx="73" cy="50" r="6" fill="#FF9B9B" opacity="0.45" />
    </Svg>
  );
}

function SchoolBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="24" y="32" width="72" height="56" rx="12" fill="#5A87FF" />
      <Rect x="32" y="40" width="56" height="40" rx="8" fill="#F9F3E8" />
      <Rect x="46" y="20" width="28" height="16" rx="6" fill="#FFC857" />
      <Path d="M60 54l-10 14h8l-4 16 16-20h-8l6-10Z" fill="#FF8B6A" />
    </Svg>
  );
}

function AlphabetBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#BFE8FF" inner="#DFF3FF" glow="#84D0FF" />
      <Path d="M45 84l15-46 15 46M50 68h20" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function LetterABadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#BFE8FF" inner="#DDF4FF" glow="#84D0FF" />
      <Path d="M44 84l16-48 16 48M49 67h22" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function LetterBBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#FFE29A" inner="#FFF2C9" glow="#FFD56A" />
      <Circle cx="34" cy="36" r="6" fill="#FFF8E0" />
      <Path d="M46 38v44M46 38h18c9 0 14 5 14 12 0 8-5 13-14 13H46m0 0h21c9 0 14 5 14 12 0 8-6 13-15 13H46" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

function LetterCBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#FFB394" inner="#FFE7DC" glow="#FF9C76" />
      <Path d="M79 45c-5-5-11-7-18-7-15 0-26 10-26 22s11 22 26 22c7 0 13-2 18-7" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="88" cy="82" r="6" fill="#FFD9CB" />
    </Svg>
  );
}

function LetterDBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#CCF7DE" inner="#EBFFF3" glow="#98E7BA" />
      <Path d="M45 38v44M45 38h14c18 0 29 9 29 22S77 82 59 82H45" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x="74" y="28" width="12" height="12" rx="4" fill="#E8FFF0" />
    </Svg>
  );
}

function LetterEBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#E8D9FF" inner="#F7F0FF" glow="#CDAEFF" />
      <Path d="M77 38H45v44h32M45 60h24" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M82 31l6 6" stroke="#F8F1FF" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}

function LetterFBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#FFDABD" inner="#FFF0E4" glow="#FFC49A" />
      <Path d="M76 38H45v44M45 60h23" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="88" cy="77" r="5" fill="#FFF2E8" />
      <Circle cx="78" cy="86" r="3.5" fill="#FFF2E8" />
    </Svg>
  );
}

function LetterGBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#C9EBFF" inner="#E8F7FF" glow="#95D6FF" />
      <Path d="M80 45c-5-5-11-7-18-7-16 0-27 10-27 22s11 22 27 22c6 0 12-2 17-5V64H66" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x="28" y="26" width="14" height="8" rx="4" fill="#EAF8FF" />
    </Svg>
  );
}

function LetterHBadge({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill="#FFD9E5" inner="#FFF0F5" glow="#FFBFD5" />
      <Path d="M44 38v44M76 38v44M44 60h32" stroke={letterStroke} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="87" cy="36" r="6" fill="#FFF0F5" />
    </Svg>
  );
}

function GenericLetterBadge({
  size,
  letter,
  fill,
  accent,
  accent2,
  variant = 0,
}: IllustrationProps & { letter: string; fill: string; accent: string; accent2?: string; variant?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <LetterTileShell fill={fill} inner={accent} glow={accent2 ?? accent} />
      {variant % 4 === 0 ? <Circle cx="88" cy="34" r="7" fill={accent} opacity="0.7" /> : null}
      {variant % 4 === 1 ? <Rect x="28" y="28" width="18" height="8" rx="4" fill={accent} opacity="0.75" /> : null}
      {variant % 4 === 2 ? <Circle cx="36" cy="82" r="6" fill={accent} opacity="0.7" /> : null}
      {variant % 4 === 3 ? <Path d="M82 30l8 8M90 30l-8 8" stroke={accent} strokeWidth="4" strokeLinecap="round" /> : null}
      {variant % 3 === 0 ? <Circle cx="78" cy="86" r="4" fill={accent2 ?? '#FFFFFF'} opacity="0.8" /> : null}
      {variant % 3 === 1 ? <Rect x="76" y="82" width="10" height="10" rx="3" fill={accent2 ?? '#FFFFFF'} opacity="0.75" /> : null}
      {variant % 3 === 2 ? <Path d="M31 40h14" stroke={accent2 ?? '#FFFFFF'} strokeWidth="4" strokeLinecap="round" opacity="0.75" /> : null}
      <Rect x="34" y="34" width="52" height="52" rx="16" fill="rgba(255,255,255,0.34)" />
      <SvgText
        x="60"
        y="76"
        textAnchor="middle"
        fontSize="46"
        fontWeight="800"
        fill={letterStrokeSoft}>
        {letter}
      </SvgText>
    </Svg>
  );
}

function OnboardingWelcome({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="42" fill="#E9F8FF" />
      <Rect x="28" y="32" width="64" height="56" rx="16" fill="#8ED7FF" />
      <Rect x="34" y="38" width="52" height="40" rx="12" fill="#FFFFFF" />
      <Circle cx="52" cy="55" r="4" fill="#25324A" />
      <Circle cx="68" cy="55" r="4" fill="#25324A" />
      <Path d="M48 66c4 5 20 5 24 0" stroke="#25324A" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Path d="M24 42l8 8M88 42l8-8M60 18v10" stroke="#FF8B6A" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}

function OnboardingCards({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Rect x="24" y="32" width="48" height="60" rx="14" fill="#FFD464" transform="rotate(-8 24 32)" />
      <Rect x="48" y="28" width="48" height="64" rx="14" fill="#FFFFFF" />
      <Rect x="54" y="36" width="36" height="22" rx="8" fill="#FFF2C9" />
      <Rect x="54" y="64" width="26" height="8" rx="4" fill="#D9E5F2" />
      <Rect x="54" y="76" width="18" height="8" rx="4" fill="#D9E5F2" />
      <Path d="M66 42l6 10 6-10" stroke="#F36E43" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

function OnboardingGames({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M34 52c0-10 8-18 18-18h16c10 0 18 8 18 18v18c0 10-8 18-18 18H52c-10 0-18-8-18-18V52Z" fill="#FF8B6A" />
      <Rect x="30" y="46" width="60" height="40" rx="16" fill="#25324A" opacity="0.14" />
      <Path d="M49 56v14M42 63h14" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <Circle cx="74" cy="60" r="4" fill="#FFD464" />
      <Circle cx="82" cy="68" r="4" fill="#59C7BE" />
      <Path d="M36 84l-8 8M84 36l8-8" stroke="#FFD464" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}

function OnboardingRewards({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="48" r="24" fill="#FFD464" />
      <Path d="M60 30l5 10 11 2-8 8 2 11-10-6-10 6 2-11-8-8 11-2 5-10Z" fill="#FFF7D1" />
      <Path d="M45 72h30l-6 24-9-8-9 8-6-24Z" fill="#59C7BE" />
      <Circle cx="89" cy="79" r="12" fill="#FF8B6A" />
      <Path d="M84 79l3 3 7-7" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

function StarReward({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M60 16l12 25 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4 12-25Z" fill="#FFD166" />
      <Circle cx="60" cy="60" r="8" fill="#FFF4CF" />
    </Svg>
  );
}

function CoinReward({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="34" fill="#5CC8BE" />
      <Circle cx="60" cy="60" r="24" fill="#B8F2D0" />
      <Path d="M53 44h14a8 8 0 0 1 0 16H55a8 8 0 0 0 0 16h16" stroke="#1F5D57" strokeWidth="6" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

function BadgeReward({ size }: IllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="50" r="26" fill="#FF8B6A" />
      <Path d="M44 79l8-18 8 7 8-7 8 18-16 18-16-18Z" fill="#FFD166" />
      <Path d="M50 50l7 7 13-14" stroke="#FFF8EF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

const svgRegistry: Partial<Record<AssetKey, (props: IllustrationProps) => React.JSX.Element>> = {
  mascot_sun: MascotSun,
  onboarding_welcome: OnboardingWelcome,
  onboarding_cards: OnboardingCards,
  onboarding_games: OnboardingGames,
  onboarding_rewards: OnboardingRewards,
  category_animals: AnimalsBadge,
  category_fruits: FruitBadge,
  category_school: SchoolBadge,
  category_alphabet: AlphabetBadge,
  letter_a: LetterABadge,
  letter_b: LetterBBadge,
  letter_c: LetterCBadge,
  letter_d: LetterDBadge,
  letter_e: LetterEBadge,
  letter_f: LetterFBadge,
  letter_g: LetterGBadge,
  letter_h: LetterHBadge,
  letter_i: ({ size }) => <GenericLetterBadge size={size} letter="I" fill="#8ED3F4" accent="#F7FDFF" accent2="#D7F1FF" variant={0} />,
  letter_j: ({ size }) => <GenericLetterBadge size={size} letter="J" fill="#FFD166" accent="#FFF7D8" accent2="#FFE9A7" variant={1} />,
  letter_k: ({ size }) => <GenericLetterBadge size={size} letter="K" fill="#FF8C64" accent="#FFE6DE" accent2="#FFD1C3" variant={2} />,
  letter_l: ({ size }) => <GenericLetterBadge size={size} letter="L" fill="#B8F2D0" accent="#F0FFF6" accent2="#D5F7E3" variant={3} />,
  letter_m: ({ size }) => <GenericLetterBadge size={size} letter="M" fill="#D9C2FF" accent="#F8F1FF" accent2="#E9DAFF" variant={4} />,
  letter_n: ({ size }) => <GenericLetterBadge size={size} letter="N" fill="#FFCAA6" accent="#FFF2EA" accent2="#FFE2CF" variant={5} />,
  letter_o: ({ size }) => <GenericLetterBadge size={size} letter="O" fill="#9ED9FF" accent="#F4FBFF" accent2="#DDF1FF" variant={6} />,
  letter_p: ({ size }) => <GenericLetterBadge size={size} letter="P" fill="#FFC7D9" accent="#FFF0F6" accent2="#FFE0EA" variant={7} />,
  letter_q: ({ size }) => <GenericLetterBadge size={size} letter="Q" fill="#8ED3F4" accent="#F3FBFF" accent2="#D7F1FF" variant={8} />,
  letter_r: ({ size }) => <GenericLetterBadge size={size} letter="R" fill="#FFD166" accent="#FFF8DB" accent2="#FFE9AB" variant={9} />,
  letter_s: ({ size }) => <GenericLetterBadge size={size} letter="S" fill="#FF8C64" accent="#FFF0EA" accent2="#FFD9C8" variant={10} />,
  letter_t: ({ size }) => <GenericLetterBadge size={size} letter="T" fill="#B8F2D0" accent="#F2FFF7" accent2="#D7F7E4" variant={11} />,
  letter_u: ({ size }) => <GenericLetterBadge size={size} letter="U" fill="#D9C2FF" accent="#F9F4FF" accent2="#EBDDFF" variant={12} />,
  letter_v: ({ size }) => <GenericLetterBadge size={size} letter="V" fill="#FFCAA6" accent="#FFF4EC" accent2="#FFE5D4" variant={13} />,
  letter_w: ({ size }) => <GenericLetterBadge size={size} letter="W" fill="#9ED9FF" accent="#F3FBFF" accent2="#DDF2FF" variant={14} />,
  letter_x: ({ size }) => <GenericLetterBadge size={size} letter="X" fill="#FFC7D9" accent="#FFF3F7" accent2="#FFE1EA" variant={15} />,
  letter_y: ({ size }) => <GenericLetterBadge size={size} letter="Y" fill="#8ED3F4" accent="#F5FBFF" accent2="#D9F2FF" variant={16} />,
  letter_z: ({ size }) => <GenericLetterBadge size={size} letter="Z" fill="#FFD166" accent="#FFF9E1" accent2="#FFECB7" variant={17} />,
  reward_star: StarReward,
  reward_coin: CoinReward,
  reward_badge: BadgeReward,
};

export function getSvgIllustration(assetKey: AssetKey) {
  return svgRegistry[assetKey];
}

import { AssetKey } from '@/src/types/domain';

export type AssetDescriptor = {
  id: AssetKey;
  label: string;
  colors: [string, string, string];
};

export const assetRegistry: Record<AssetKey, AssetDescriptor> = {
  mascot_sun: { id: 'mascot_sun', label: 'EN', colors: ['#FFD166', '#FF9F68', '#FFF4CF'] },
  onboarding_welcome: { id: 'onboarding_welcome', label: 'Hi', colors: ['#8ED3F4', '#B8F2D0', '#FFFFFF'] },
  onboarding_cards: { id: 'onboarding_cards', label: 'ABC', colors: ['#FFD166', '#FFE6C7', '#FFFFFF'] },
  onboarding_games: { id: 'onboarding_games', label: 'Go', colors: ['#FF8C64', '#FFD7C2', '#FFFFFF'] },
  onboarding_rewards: { id: 'onboarding_rewards', label: 'WIN', colors: ['#B8F2D0', '#5CC8BE', '#FFFFFF'] },
  category_alphabet: { id: 'category_alphabet', label: 'Aa', colors: ['#8ED3F4', '#E3F7FF', '#FFFFFF'] },
  letter_a: { id: 'letter_a', label: 'A', colors: ['#8ED3F4', '#DFF4FF', '#FFFFFF'] },
  letter_b: { id: 'letter_b', label: 'B', colors: ['#FFD166', '#FFF0BD', '#FFFFFF'] },
  letter_c: { id: 'letter_c', label: 'C', colors: ['#FF8C64', '#FFE0D4', '#FFFFFF'] },
  letter_d: { id: 'letter_d', label: 'D', colors: ['#B8F2D0', '#DDFBE8', '#FFFFFF'] },
  letter_e: { id: 'letter_e', label: 'E', colors: ['#D9C2FF', '#F0E6FF', '#FFFFFF'] },
  letter_f: { id: 'letter_f', label: 'F', colors: ['#FFCAA6', '#FFE8D8', '#FFFFFF'] },
  letter_g: { id: 'letter_g', label: 'G', colors: ['#9ED9FF', '#E7F6FF', '#FFFFFF'] },
  letter_h: { id: 'letter_h', label: 'H', colors: ['#FFC7D9', '#FFE8F0', '#FFFFFF'] },
  letter_i: { id: 'letter_i', label: 'I', colors: ['#8ED3F4', '#E3F7FF', '#FFFFFF'] },
  letter_j: { id: 'letter_j', label: 'J', colors: ['#FFD166', '#FFF2C5', '#FFFFFF'] },
  letter_k: { id: 'letter_k', label: 'K', colors: ['#FF8C64', '#FFE0D4', '#FFFFFF'] },
  letter_l: { id: 'letter_l', label: 'L', colors: ['#B8F2D0', '#DFFBEA', '#FFFFFF'] },
  letter_m: { id: 'letter_m', label: 'M', colors: ['#D9C2FF', '#EFE5FF', '#FFFFFF'] },
  letter_n: { id: 'letter_n', label: 'N', colors: ['#FFCAA6', '#FFEBDD', '#FFFFFF'] },
  letter_o: { id: 'letter_o', label: 'O', colors: ['#9ED9FF', '#E7F6FF', '#FFFFFF'] },
  letter_p: { id: 'letter_p', label: 'P', colors: ['#FFC7D9', '#FFE8F0', '#FFFFFF'] },
  letter_q: { id: 'letter_q', label: 'Q', colors: ['#8ED3F4', '#DFF4FF', '#FFFFFF'] },
  letter_r: { id: 'letter_r', label: 'R', colors: ['#FFD166', '#FFF0BD', '#FFFFFF'] },
  letter_s: { id: 'letter_s', label: 'S', colors: ['#FF8C64', '#FFE4DA', '#FFFFFF'] },
  letter_t: { id: 'letter_t', label: 'T', colors: ['#B8F2D0', '#E5FCEF', '#FFFFFF'] },
  letter_u: { id: 'letter_u', label: 'U', colors: ['#D9C2FF', '#F3EBFF', '#FFFFFF'] },
  letter_v: { id: 'letter_v', label: 'V', colors: ['#FFCAA6', '#FFF0E5', '#FFFFFF'] },
  letter_w: { id: 'letter_w', label: 'W', colors: ['#9ED9FF', '#EDF8FF', '#FFFFFF'] },
  letter_x: { id: 'letter_x', label: 'X', colors: ['#FFC7D9', '#FFF0F5', '#FFFFFF'] },
  letter_y: { id: 'letter_y', label: 'Y', colors: ['#8ED3F4', '#E5F8FF', '#FFFFFF'] },
  letter_z: { id: 'letter_z', label: 'Z', colors: ['#FFD166', '#FFF4D3', '#FFFFFF'] },
  category_numbers: { id: 'category_numbers', label: '123', colors: ['#FFD166', '#FFF2C5', '#FFFFFF'] },
  category_colors: { id: 'category_colors', label: 'RGB', colors: ['#FF8C64', '#FFE0D4', '#FFFFFF'] },
  category_animals: { id: 'category_animals', label: 'Zoo', colors: ['#B8F2D0', '#DFFBEA', '#FFFFFF'] },
  category_fruits: { id: 'category_fruits', label: 'App', colors: ['#F7A1A1', '#FFE4E4', '#FFFFFF'] },
  category_family: { id: 'category_family', label: 'Fam', colors: ['#D9C2FF', '#EFE5FF', '#FFFFFF'] },
  category_school: { id: 'category_school', label: 'Sch', colors: ['#8ED3F4', '#DAF4FF', '#FFFFFF'] },
  category_body: { id: 'category_body', label: 'Body', colors: ['#FFCAA6', '#FFEBDD', '#FFFFFF'] },
  reward_star: { id: 'reward_star', label: 'STAR', colors: ['#FFD166', '#FFF1BE', '#FFFFFF'] },
  reward_coin: { id: 'reward_coin', label: 'COIN', colors: ['#5CC8BE', '#D5F6F2', '#FFFFFF'] },
  reward_badge: { id: 'reward_badge', label: 'OK', colors: ['#FF8C64', '#FFD8C8', '#FFFFFF'] },
};

export function getAssetDescriptor(key: AssetKey): AssetDescriptor {
  return assetRegistry[key] ?? { id: key, label: key.slice(0, 3).toUpperCase(), colors: ['#C7CCDA', '#E9ECF4', '#FFFFFF'] };
}

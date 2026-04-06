import { Achievement } from '@/src/types/domain';

export const achievementsSeed: Achievement[] = [
  { id: 'first_steps', title: 'Ilk qadam', description: 'Birinchi darsni tugatdi', iconAsset: 'reward_badge' },
  { id: 'star_friend', title: 'Yulduz ustasi', description: "10 ta yulduz yig'di", iconAsset: 'reward_star' },
  { id: 'coin_box', title: 'Tanga qutisi', description: '30 ta tanga jamladi', iconAsset: 'reward_coin' },
  { id: 'daily_bloom', title: "Ketma-ket o'yinchi", description: "3 kun ketma-ket o'ynadi", iconAsset: 'reward_badge' },
];

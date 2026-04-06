import { CelebrationBanner } from '@/src/components/ui/celebration-banner';

type Props = {
  title: string;
  subtitle: string;
};

export function ResultBanner({ title, subtitle }: Props) {
  return <CelebrationBanner title={title} subtitle={subtitle} />;
}

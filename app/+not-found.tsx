import { EmptyState } from '@/src/components/ui/empty-state';
import { ScreenContainer } from '@/src/components/ui/screen-container';

export default function NotFoundScreen() {
  return (
    <ScreenContainer>
      <EmptyState title="Sahifa topilmadi" subtitle="Keling, bosh sahifaga qaytib boshqa bo'limni ochamiz." />
    </ScreenContainer>
  );
}

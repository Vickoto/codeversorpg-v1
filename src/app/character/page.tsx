
import { RpgDashboard } from '@/components/rpg-dashboard';

// This is a temporary measure to reuse the state logic from RpgDashboard.
// In the future, this will have its own state management.
export default function CharacterPage() {
  return <RpgDashboard view="character" />;
}

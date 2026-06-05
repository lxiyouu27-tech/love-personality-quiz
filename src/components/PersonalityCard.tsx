import type { PersonalityProfile } from '../types';

interface PersonalityCardProps {
  profile: PersonalityProfile;
  isSecondary?: boolean;
}

export function PersonalityCard({ profile, isSecondary }: PersonalityCardProps) {
  if (isSecondary) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <p className="text-gray-500 text-sm mb-2">你的隐藏人格</p>
        <p className="text-2xl mb-1">{profile.emoji}</p>
        <p className="text-lg font-semibold text-gray-700">{profile.name}</p>
        <p className="text-sm text-gray-500 mt-1 italic">{profile.os}</p>
      </div>
    );
  }

  return null;
}

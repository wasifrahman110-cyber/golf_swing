import { JOINT_ANGLES } from '../../constants/jointDefinitions';
import { JointScoreCard } from './JointScoreCard';

export function JointScoreGrid({ jointScores, comparison }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.keys(JOINT_ANGLES).map((jointName) => (
        <JointScoreCard
          key={jointName}
          jointName={jointName}
          score={jointScores?.[jointName] ?? 100}
          comparison={comparison}
        />
      ))}
    </div>
  );
}

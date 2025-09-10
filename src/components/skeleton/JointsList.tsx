import styles from './skeleton.module.sass';
import type { JointType } from '../../hooks/usePoseDetection';

type JointsListProps = {
  joints: JointType[];
};

/**
 * 検出された関節の座標リストを表示するコンポーネント
 */
export const JointsList = ({ joints }: JointsListProps) => (
  <ul className={styles.list}>
    {joints.map((joint) => (
      <li key={joint.name}>
        <span>{joint.name}:</span>
        <span>({Math.round(joint.x * 1000) / 1000}, {Math.round(joint.y * 1000) / 1000})</span>
      </li>
    ))}
  </ul>
);

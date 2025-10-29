import styles from './skeleton.module.sass'

type DebugDisplayProps = {
  rightHandUp: boolean
  leftHandUp: boolean
  bothHandsUp: boolean
  counter: number
}

/**
 * 手の挙上状態を表示するデバッグ用コンポーネント
 */
export const DebugDisplay = ({ rightHandUp, leftHandUp, counter }: DebugDisplayProps) => (
  <div className={styles.debug}>
    <p>{`右腕を振った回数: ${counter}`}</p>
    <p>{`右手が${rightHandUp ? '上がっている' : '下がっている'}`}</p>
    <p>{`左手が${leftHandUp ? '上がっている' : '下がっている'}`}</p>
    {/* {bothHandsUp && <p>両手が上がっている</p>} */}
  </div>
);

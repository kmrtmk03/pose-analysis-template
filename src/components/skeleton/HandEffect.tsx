import styles from './skeleton.module.sass';

type HandEffectProps = {
  x: number; // -1から1の正規化されたx座標
  y: number; // -1から1の正規化されたy座標
  color: string; // エフェクトの色
  isHandUp: boolean; // 手が上がっているかの状態
};

/**
 * 手の位置にエフェクトを表示するコンポーネント
 */
export const HandEffect = ({ x, y, color, isHandUp }: HandEffectProps) => {
  // isHandUpの状態に応じてクラス名を変更
  const effectClassName = `${styles.handEffect} ${isHandUp ? styles.handUp : ''}`;

  // 正規化座標をビューポートのパーセンテージに変換
  const style = {
    // x: -1 -> left: 0%, x: 1 -> left: 100%
    left: `${(x + 1) / 2 * 100}%`,
    // y: -1 -> top: 100%, y: 1 -> top: 0%
    top: `${(-y + 1) / 2 * 100}%`,
    '--effect-color': isHandUp ? color : '#333',
  };

  return <div className={effectClassName} style={style} />;
};
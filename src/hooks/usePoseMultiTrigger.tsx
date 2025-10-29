// 下記のように呼び出す
// 
// const { triggered: bothHandsUp } = usePoseMultiTrigger({
//   joints,
//   conditions: [
//     { target: 'right_wrist', reference: 'right_shoulder' },
//     { target: 'left_wrist', reference: 'left_shoulder' },
//   ],
//   mode: 'AND',
// })

/**
 * ========== import ==========
 */
import { useEffect, useState } from 'react'
import { JointType } from './usePoseDetection'

/**
 * ========== 型 ==========
 */
type SingleCondition = {
  // ターゲットの関節
  target: string;
  // 比較する関節
  reference: string;
  // 比較する軸 (x or y)
  axis: 'x' | 'y';
  // 比較演算子 (> or <)
  operator: '>' | '<';
  // 閾値
  threshold?: number;
}

type PoseMultiTriggerOptions = {
  // usePoseDetectionで取得したjointsを渡す
  joints: JointType[];
  // 条件を配列で渡す
  conditions: SingleCondition[];
  // 複数条件のANDかORを選ぶ
  mode?: 'AND' | 'OR';
}

/**
 * ========== フック ==========
 */
const usePoseMultiTrigger = ({ joints, conditions, mode = 'AND' }: PoseMultiTriggerOptions) => {
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    // 配列が空の場合はfalseをセットして処理を抜ける
    if (conditions.length === 0) {
      setTriggered(false)
      return
    }

    // それぞれの条件の結果を返す
    const results = conditions.map((cond) => {
      // ターゲットの座標を取得
      const t = joints.find(j => j.name === cond.target)

      // 比較する座標を取得
      const r = joints.find(j => j.name === cond.reference)

      // 座標の比較
      if (t && r) {
        // 閾値
        const threshold = cond.threshold ?? 0
        // ターゲットの座標
        const targetValue = t[cond.axis]
        // 比較する座標
        const referenceValue = r[cond.axis]

        // オペレーターに応じて分岐
        switch (cond.operator) {
          case '>':
            return targetValue > referenceValue + threshold
          case '<':
            return targetValue < referenceValue - threshold
          default:
            return false;
        }
      }

      // 関節が見つからない場合はfalseを返す
      return false
    })

    // モードによって分岐
    if (mode === 'AND') {
      // 全てがtrueの場合
      setTriggered(results.every(res => res))
    } else {
      // 一つでもtrueの場合
      setTriggered(results.some(res => res))
    }
  }, [joints, conditions, mode])

  // 結果を返す
  return { triggered }
}

export default usePoseMultiTrigger
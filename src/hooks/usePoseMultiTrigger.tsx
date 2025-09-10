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

import { useEffect, useState } from 'react'
import { JointType } from './usePoseDetection'

type SingleCondition = {
  target: string;
  reference: string;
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

const usePoseMultiTrigger = ({ joints, conditions, mode = 'AND' }: PoseMultiTriggerOptions) => {
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    if (conditions.length === 0) {
      setTriggered(false)
      return
    }

    const results = conditions.map((cond) => {
      const t = joints.find(j => j.name === cond.target)
      const r = joints.find(j => j.name === cond.reference)
      if (t && r) {
        return t.y > r.y + (cond.threshold ?? 0)
      }
      return false
    })

    if (mode === 'AND') {
      setTriggered(results.every(res => res))
    } else {
      setTriggered(results.some(res => res))
    }
  }, [joints, conditions, mode])

  return { triggered }
}

export default usePoseMultiTrigger
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/

func minMoves(sx int, sy int, tx int, ty int) int {
	result := 0
	for sx != tx || sy != ty {
		if sx > tx || sy > ty {
			return -1
		}
		if tx < ty {
			if tx > ty-tx {
				ty -= tx
			} else {
				if ty%2 != 0 {
					return -1
				}
				ty /= 2
			}
		} else if tx > ty {
			if ty > tx-ty {
				tx -= ty
			} else {
				if tx%2 != 0 {
					return -1
				}
				tx /= 2
			}
		} else {
			if sx == 0 {
				tx -= ty
			} else if sy == 0 {
				ty -= tx
			} else {
				return -1
			}
		}
		result++
	}
	return result
}

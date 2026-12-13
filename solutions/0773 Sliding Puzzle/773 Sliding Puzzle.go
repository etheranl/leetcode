// @desc see:https://leetcode.com/problems/sliding-puzzle/description/

import "strings"

func slidingPuzzle(board [][]int) int {
	const target = "123450"
	moves := [6][]int{
		{1, 3}, {0, 2, 4}, {1, 5},
		{0, 4}, {1, 3, 5}, {2, 4},
	}

	startBytes := make([]byte, 0, 6)
	for _, row := range board {
		for _, v := range row {
			startBytes = append(startBytes, byte('0'+v))
		}
	}
	start := string(startBytes)
	if start == target {
		return 0
	}

	type item struct {
		state string
		steps int
	}
	queue := []item{{state: start, steps: 0}}
	seen := map[string]bool{start: true}

	for head := 0; head < len(queue); head++ {
		cur := queue[head]
		zeroIdx := strings.IndexByte(cur.state, '0')
		for _, nextIdx := range moves[zeroIdx] {
			buf := []byte(cur.state)
			buf[zeroIdx], buf[nextIdx] = buf[nextIdx], buf[zeroIdx]
			nextState := string(buf)
			if nextState == target {
				return cur.steps + 1
			}
			if !seen[nextState] {
				seen[nextState] = true
				queue = append(queue, item{state: nextState, steps: cur.steps + 1})
			}
		}
	}

	return -1
}

// @desc see:https://leetcode.com/problems/design-a-leaderboard/description/

import "sort"

type Leaderboard struct {
	scores map[int]int
}

func Constructor() Leaderboard {
	return Leaderboard{
		scores: make(map[int]int),
	}
}

func (this *Leaderboard) AddScore(playerId int, score int) {
	this.scores[playerId] += score
}

func (this *Leaderboard) Top(K int) int {
	vals := make([]int, 0, len(this.scores))
	for _, s := range this.scores {
		vals = append(vals, s)
	}
	sort.Slice(vals, func(i, j int) bool {
		return vals[i] > vals[j]
	})
	limit := K
	if limit > len(vals) {
		limit = len(vals)
	}
	sum := 0
	for i := 0; i < limit; i++ {
		sum += vals[i]
	}
	return sum
}

func (this *Leaderboard) Reset(playerId int) {
	delete(this.scores, playerId)
}

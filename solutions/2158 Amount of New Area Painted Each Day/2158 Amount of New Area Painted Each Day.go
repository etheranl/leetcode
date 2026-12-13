// @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/

import "sort"

func amountPainted(paint [][]int) []int {
	var intervals [][2]int
	res := make([]int, 0, len(paint))

	for _, p := range paint {
		start, end := p[0], p[1]
		lo := sort.Search(len(intervals), func(i int) bool {
			return intervals[i][1] >= start
		})
		hi := lo
		newLeft, newRight := start, end
		paintAmount := end - start

		for hi < len(intervals) && intervals[hi][0] <= end {
			l, r := intervals[hi][0], intervals[hi][1]
			ovStart := start
			if l > ovStart {
				ovStart = l
			}
			ovEnd := end
			if r < ovEnd {
				ovEnd = r
			}
			if ovEnd > ovStart {
				paintAmount -= ovEnd - ovStart
			}
			if l < newLeft {
				newLeft = l
			}
			if r > newRight {
				newRight = r
			}
			hi++
		}

		if lo == hi {
			intervals = append(intervals, [2]int{})
			copy(intervals[lo+1:], intervals[lo:])
			intervals[lo] = [2]int{newLeft, newRight}
		} else {
			intervals[lo] = [2]int{newLeft, newRight}
			if hi > lo+1 {
				intervals = append(intervals[:lo+1], intervals[hi:]...)
			}
		}

		res = append(res, paintAmount)
	}

	return res
}

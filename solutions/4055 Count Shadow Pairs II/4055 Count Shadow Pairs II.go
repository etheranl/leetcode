// @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/

import "slices"

func shadowPairs(nums []int) int {
	mergeAndCount := func(left, right []int) ([]int, int) {
		merged := make([]int, 0, len(left)+len(right))
		cnt := 0
		var stk1, stk2Val, stk2Pos []int
		i := 0
		for _, idx := range right {
			for i < len(left) && left[i] < idx {
				lv := nums[left[i]]
				for len(stk1) > 0 && stk1[len(stk1)-1] < lv {
					stk1 = stk1[:len(stk1)-1]
				}
				if len(stk2Pos) > 0 && len(stk1) < stk2Pos[len(stk2Pos)-1] {
					stk2Pos[len(stk2Pos)-1] = len(stk1)
				}
				stk1 = append(stk1, lv)
				merged = append(merged, left[i])
				i++
			}
			rv := nums[idx]
			for len(stk2Val) > 0 && stk2Val[len(stk2Val)-1] >= rv {
				stk2Val = stk2Val[:len(stk2Val)-1]
				base := stk2Pos[len(stk2Pos)-1]
				stk2Pos = stk2Pos[:len(stk2Pos)-1]
				if len(stk2Pos) > 0 && base < stk2Pos[len(stk2Pos)-1] {
					stk2Pos[len(stk2Pos)-1] = base
				}
			}
			basePos := 0
			if len(stk2Pos) > 0 {
				basePos = stk2Pos[len(stk2Pos)-1]
			}
			cnt += len(stk1) - basePos
			stk2Val = append(stk2Val, rv)
			stk2Pos = append(stk2Pos, len(stk1))
			merged = append(merged, idx)
		}
		for i < len(left) {
			merged = append(merged, left[i])
			i++
		}
		return merged, cnt
	}

	vals := slices.Clone(nums)
	slices.Sort(vals)
	vals = slices.Compact(vals)
	valToIdx := make(map[int]int, len(vals))
	for i, v := range vals {
		valToIdx[v] = i
	}
	groups := make([][]int, len(vals))
	for i, v := range nums {
		idx := valToIdx[v]
		groups[idx] = append(groups[idx], i)
	}

	result := 0
	for len(groups) > 1 {
		nextGroups := make([][]int, 0, (len(groups)+1)/2)
		for i := 0; i+1 < len(groups); i += 2 {
			merged, cnt := mergeAndCount(groups[i], groups[i+1])
			result += cnt
			nextGroups = append(nextGroups, merged)
		}
		if len(groups)&1 == 1 {
			nextGroups = append(nextGroups, groups[len(groups)-1])
		}
		groups = nextGroups
	}
	return result
}

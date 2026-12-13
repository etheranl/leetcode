// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/

import "math/rand"

type RandomizedCollection struct {
	values    []int
	positions map[int]map[int]struct{}
}

func Constructor() RandomizedCollection {
	return RandomizedCollection{
		positions: make(map[int]map[int]struct{}),
	}
}

func (this *RandomizedCollection) Insert(val int) bool {
	set := this.positions[val]
	if set == nil {
		set = make(map[int]struct{})
		this.positions[val] = set
	}
	absent := len(set) == 0
	set[len(this.values)] = struct{}{}
	this.values = append(this.values, val)
	return absent
}

func (this *RandomizedCollection) Remove(val int) bool {
	set := this.positions[val]
	if len(set) == 0 {
		return false
	}
	var idx int
	for k := range set {
		idx = k
		break
	}
	delete(set, idx)

	lastIdx := len(this.values) - 1
	lastVal := this.values[lastIdx]
	if idx != lastIdx {
		this.values[idx] = lastVal
		lastSet := this.positions[lastVal]
		delete(lastSet, lastIdx)
		lastSet[idx] = struct{}{}
	}
	this.values = this.values[:lastIdx]
	return true
}

func (this *RandomizedCollection) GetRandom() int {
	return this.values[rand.Intn(len(this.values))]
}

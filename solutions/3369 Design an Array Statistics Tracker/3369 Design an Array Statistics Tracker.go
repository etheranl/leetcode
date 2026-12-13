// @desc see:https://leetcode.com/problems/design-an-array-statistics-tracker/description/

import "container/heap"

type freqEntry struct {
	freq int
	val  int
}

type freqMaxHeap []freqEntry

func (h freqMaxHeap) Len() int { return len(h) }
func (h freqMaxHeap) Less(i, j int) bool {
	if h[i].freq != h[j].freq {
		return h[i].freq > h[j].freq
	}
	return h[i].val < h[j].val
}
func (h freqMaxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *freqMaxHeap) Push(x any)   { *h = append(*h, x.(freqEntry)) }
func (h *freqMaxHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type intMinHeap []int

func (h intMinHeap) Len() int           { return len(h) }
func (h intMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h intMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *intMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *intMinHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type intMaxHeap []int

func (h intMaxHeap) Len() int           { return len(h) }
func (h intMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h intMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *intMaxHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *intMaxHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type StatisticsTracker struct {
	deque         []int
	head          int
	count         map[int]int
	frequencyHeap freqMaxHeap
	total         int64
	smallHeap     intMaxHeap
	largeHeap     intMinHeap
	smallRemove   map[int]int
	largeRemove   map[int]int
	balance       int
}

func Constructor() StatisticsTracker {
	return StatisticsTracker{
		count:       make(map[int]int),
		smallRemove: make(map[int]int),
		largeRemove: make(map[int]int),
	}
}

func (this *StatisticsTracker) AddNumber(number int) {
	this.deque = append(this.deque, number)
	this.total += int64(number)

	this.count[number]++
	heap.Push(&this.frequencyHeap, freqEntry{this.count[number], number})

	if len(this.largeHeap) == 0 || number >= this.largeHeap[0] {
		heap.Push(&this.largeHeap, number)
		this.balance++
	} else {
		heap.Push(&this.smallHeap, number)
		this.balance--
	}

	this.keepBalance()
}

func (this *StatisticsTracker) RemoveFirstAddedNumber() {
	value := this.deque[this.head]
	this.head++
	if this.head > 1024 && this.head*2 >= len(this.deque) {
		this.deque = append([]int(nil), this.deque[this.head:]...)
		this.head = 0
	}

	this.count[value]--
	if this.count[value] > 0 {
		heap.Push(&this.frequencyHeap, freqEntry{this.count[value], value})
	}

	this.total -= int64(value)

	if len(this.largeHeap) > 0 && value >= this.largeHeap[0] {
		this.largeRemove[value]++
		this.balance--
	} else {
		this.smallRemove[value]++
		this.balance++
	}

	this.keepBalance()
}

func (this *StatisticsTracker) keepBalance() {
	if this.balance > 1 {
		heap.Push(&this.smallHeap, heap.Pop(&this.largeHeap).(int))
		this.balance -= 2
	}
	if this.balance < 0 {
		heap.Push(&this.largeHeap, heap.Pop(&this.smallHeap).(int))
		this.balance += 2
	}

	for len(this.smallHeap) > 0 && this.smallRemove[this.smallHeap[0]] > 0 {
		removed := heap.Pop(&this.smallHeap).(int)
		this.smallRemove[removed]--
	}

	for len(this.largeHeap) > 0 && this.largeRemove[this.largeHeap[0]] > 0 {
		removed := heap.Pop(&this.largeHeap).(int)
		this.largeRemove[removed]--
	}
}

func (this *StatisticsTracker) GetMean() int {
	return int(this.total / int64(len(this.deque)-this.head))
}

func (this *StatisticsTracker) GetMedian() int {
	return this.largeHeap[0]
}

func (this *StatisticsTracker) GetMode() int {
	for len(this.frequencyHeap) > 0 {
		top := this.frequencyHeap[0]
		if this.count[top.val] == top.freq {
			return top.val
		}
		heap.Pop(&this.frequencyHeap)
	}
	return 0
}

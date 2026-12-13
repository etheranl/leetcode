// @desc see:https://leetcode.com/problems/max-stack/description/

import "container/heap"

type maxStackNode struct {
	val int
	id  int
}

type maxStackHeap []maxStackNode

func (h maxStackHeap) Len() int { return len(h) }
func (h maxStackHeap) Less(i, j int) bool {
	if h[i].val != h[j].val {
		return h[i].val > h[j].val
	}
	return h[i].id > h[j].id
}
func (h maxStackHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *maxStackHeap) Push(x interface{}) { *h = append(*h, x.(maxStackNode)) }
func (h *maxStackHeap) Pop() interface{} {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

type MaxStack struct {
	stack   []maxStackNode
	maxHeap maxStackHeap
	nodeId  int
	deleted map[int]bool
}

func Constructor() MaxStack {
	return MaxStack{
		deleted: make(map[int]bool),
	}
}

func (this *MaxStack) cleanStack() {
	for len(this.stack) > 0 && this.deleted[this.stack[len(this.stack)-1].id] {
		this.stack = this.stack[:len(this.stack)-1]
	}
}

func (this *MaxStack) cleanMaxHeap() {
	for len(this.maxHeap) > 0 && this.deleted[this.maxHeap[0].id] {
		heap.Pop(&this.maxHeap)
	}
}

func (this *MaxStack) Push(x int) {
	node := maxStackNode{val: x, id: this.nodeId}
	this.nodeId++
	this.stack = append(this.stack, node)
	heap.Push(&this.maxHeap, node)
}

func (this *MaxStack) Pop() int {
	this.cleanStack()
	node := this.stack[len(this.stack)-1]
	this.stack = this.stack[:len(this.stack)-1]
	this.deleted[node.id] = true
	return node.val
}

func (this *MaxStack) Top() int {
	this.cleanStack()
	return this.stack[len(this.stack)-1].val
}

func (this *MaxStack) PeekMax() int {
	this.cleanMaxHeap()
	return this.maxHeap[0].val
}

func (this *MaxStack) PopMax() int {
	this.cleanMaxHeap()
	node := heap.Pop(&this.maxHeap).(maxStackNode)
	this.deleted[node.id] = true
	return node.val
}

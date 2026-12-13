// @desc see:https://leetcode.com/problems/design-event-manager/description/

import "container/heap"

type eventItem struct {
	priority int
	id       int
}

type eventHeap []eventItem

func (h eventHeap) Len() int { return len(h) }
func (h eventHeap) Less(i, j int) bool {
	if h[i].priority != h[j].priority {
		return h[i].priority > h[j].priority
	}
	return h[i].id < h[j].id
}
func (h eventHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *eventHeap) Push(x any)   { *h = append(*h, x.(eventItem)) }
func (h *eventHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type EventManager struct {
	active map[int]int
	h      eventHeap
}

func Constructor(events [][]int) EventManager {
	active := make(map[int]int, len(events))
	h := make(eventHeap, 0, len(events))
	for _, e := range events {
		id, p := e[0], e[1]
		active[id] = p
		h = append(h, eventItem{priority: p, id: id})
	}
	heap.Init(&h)
	return EventManager{active: active, h: h}
}

func (this *EventManager) UpdatePriority(eventId int, newPriority int) {
	this.active[eventId] = newPriority
	heap.Push(&this.h, eventItem{priority: newPriority, id: eventId})
}

func (this *EventManager) PollHighest() int {
	for this.h.Len() > 0 {
		top := heap.Pop(&this.h).(eventItem)
		if p, ok := this.active[top.id]; ok && p == top.priority {
			delete(this.active, top.id)
			return top.id
		}
	}
	return -1
}

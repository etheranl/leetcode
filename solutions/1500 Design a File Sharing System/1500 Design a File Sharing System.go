// @desc see:https://leetcode.com/problems/design-a-file-sharing-system/description/

import (
	"container/heap"
	"sort"
)

type intMinHeap []int

func (h intMinHeap) Len() int            { return len(h) }
func (h intMinHeap) Less(i, j int) bool  { return h[i] < h[j] }
func (h intMinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *intMinHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *intMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type FileSharing struct {
	chunkToUsers []map[int]struct{}
	userToChunks map[int]map[int]struct{}
	availableIds intMinHeap
	nextId       int
}

func Constructor(m int) FileSharing {
	chunkToUsers := make([]map[int]struct{}, m+1)
	for i := range chunkToUsers {
		chunkToUsers[i] = make(map[int]struct{})
	}
	return FileSharing{
		chunkToUsers: chunkToUsers,
		userToChunks: make(map[int]map[int]struct{}),
		nextId:       1,
	}
}

func (this *FileSharing) Join(ownedChunks []int) int {
	var userId int
	if len(this.availableIds) > 0 {
		userId = heap.Pop(&this.availableIds).(int)
	} else {
		userId = this.nextId
		this.nextId++
	}

	chunks := make(map[int]struct{}, len(ownedChunks))
	for _, chunk := range ownedChunks {
		chunks[chunk] = struct{}{}
		this.chunkToUsers[chunk][userId] = struct{}{}
	}
	this.userToChunks[userId] = chunks
	return userId
}

func (this *FileSharing) Leave(userID int) {
	chunks, ok := this.userToChunks[userID]
	if !ok {
		return
	}
	for chunk := range chunks {
		delete(this.chunkToUsers[chunk], userID)
	}
	delete(this.userToChunks, userID)
	heap.Push(&this.availableIds, userID)
}

func (this *FileSharing) Request(userID int, chunkID int) []int {
	usersSet := this.chunkToUsers[chunkID]
	usersWithChunk := make([]int, 0, len(usersSet))
	for uid := range usersSet {
		usersWithChunk = append(usersWithChunk, uid)
	}
	sort.Ints(usersWithChunk)

	if len(usersWithChunk) > 0 {
		if this.userToChunks[userID] == nil {
			this.userToChunks[userID] = make(map[int]struct{})
		}
		this.userToChunks[userID][chunkID] = struct{}{}
		this.chunkToUsers[chunkID][userID] = struct{}{}
	}

	return usersWithChunk
}

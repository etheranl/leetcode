// @desc see:https://leetcode.com/problems/design-video-sharing-platform/description/

import "container/heap"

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

type videoData struct {
	content  string
	views    int
	likes    int
	dislikes int
}

type VideoSharingPlatform struct {
	videos       map[int]*videoData
	availableIds *intMinHeap
	nextId       int
}

func Constructor() VideoSharingPlatform {
	return VideoSharingPlatform{
		videos:       make(map[int]*videoData),
		availableIds: &intMinHeap{},
		nextId:       0,
	}
}

func (this *VideoSharingPlatform) Upload(video string) int {
	var videoId int
	if this.availableIds.Len() > 0 {
		videoId = heap.Pop(this.availableIds).(int)
	} else {
		videoId = this.nextId
		this.nextId++
	}
	this.videos[videoId] = &videoData{content: video}
	return videoId
}

func (this *VideoSharingPlatform) Remove(videoId int) {
	if _, ok := this.videos[videoId]; ok {
		delete(this.videos, videoId)
		heap.Push(this.availableIds, videoId)
	}
}

func (this *VideoSharingPlatform) Watch(videoId int, startMinute int, endMinute int) string {
	v, ok := this.videos[videoId]
	if !ok {
		return "-1"
	}
	v.views++
	actualEndMinute := endMinute
	if len(v.content)-1 < actualEndMinute {
		actualEndMinute = len(v.content) - 1
	}
	return v.content[startMinute : actualEndMinute+1]
}

func (this *VideoSharingPlatform) Like(videoId int) {
	if v, ok := this.videos[videoId]; ok {
		v.likes++
	}
}

func (this *VideoSharingPlatform) Dislike(videoId int) {
	if v, ok := this.videos[videoId]; ok {
		v.dislikes++
	}
}

func (this *VideoSharingPlatform) GetLikesAndDislikes(videoId int) []int {
	v, ok := this.videos[videoId]
	if !ok {
		return []int{-1}
	}
	return []int{v.likes, v.dislikes}
}

func (this *VideoSharingPlatform) GetViews(videoId int) int {
	v, ok := this.videos[videoId]
	if !ok {
		return -1
	}
	return v.views
}

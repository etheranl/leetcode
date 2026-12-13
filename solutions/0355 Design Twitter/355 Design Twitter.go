// @desc see:https://leetcode.com/problems/design-twitter/description/

import "sort"

type tweet struct {
	time int
	id   int
}

type Twitter struct {
	time      int
	tweets    map[int][]tweet
	following map[int]map[int]bool
}

func Constructor() Twitter {
	return Twitter{
		tweets:    make(map[int][]tweet),
		following: make(map[int]map[int]bool),
	}
}

func (this *Twitter) PostTweet(userId int, tweetId int) {
	this.tweets[userId] = append(this.tweets[userId], tweet{
		time: this.time,
		id:   tweetId,
	})
	this.time++
}

func (this *Twitter) GetNewsFeed(userId int) []int {
	users := map[int]bool{userId: true}
	for followeeId := range this.following[userId] {
		users[followeeId] = true
	}

	var recent []tweet
	for uid := range users {
		ts := this.tweets[uid]
		start := len(ts) - 10
		if start < 0 {
			start = 0
		}
		recent = append(recent, ts[start:]...)
	}

	sort.Slice(recent, func(i, j int) bool {
		return recent[i].time > recent[j].time
	})

	limit := len(recent)
	if limit > 10 {
		limit = 10
	}
	res := make([]int, limit)
	for i := 0; i < limit; i++ {
		res[i] = recent[i].id
	}
	return res
}

func (this *Twitter) Follow(followerId int, followeeId int) {
	if this.following[followerId] == nil {
		this.following[followerId] = make(map[int]bool)
	}
	this.following[followerId][followeeId] = true
}

func (this *Twitter) Unfollow(followerId int, followeeId int) {
	if this.following[followerId] != nil {
		delete(this.following[followerId], followeeId)
	}
}

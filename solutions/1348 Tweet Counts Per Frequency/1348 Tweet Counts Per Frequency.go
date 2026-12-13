// @desc see:https://leetcode.com/problems/tweet-counts-per-frequency/description/

type TweetCounts struct {
	tweets map[string][]int
}

func Constructor() TweetCounts {
	return TweetCounts{
		tweets: make(map[string][]int),
	}
}

func (this *TweetCounts) RecordTweet(tweetName string, time int) {
	this.tweets[tweetName] = append(this.tweets[tweetName], time)
}

func (this *TweetCounts) GetTweetCountsPerFrequency(freq string, tweetName string, startTime int, endTime int) []int {
	interval := 86400
	if freq == "minute" {
		interval = 60
	} else if freq == "hour" {
		interval = 3600
	}

	count := (endTime-startTime)/interval + 1
	result := make([]int, count)
	for _, t := range this.tweets[tweetName] {
		if t >= startTime && t <= endTime {
			result[(t-startTime)/interval]++
		}
	}
	return result
}

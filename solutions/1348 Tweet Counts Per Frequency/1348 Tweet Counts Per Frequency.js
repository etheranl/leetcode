/**
 * @desc see:https://leetcode.com/problems/tweet-counts-per-frequency/description/
 */

var TweetCounts = function() {
  this.tweets = new Map();
};

/**
 * @param {string} tweetName
 * @param {number} time
 * @return {void}
 */
TweetCounts.prototype.recordTweet = function(tweetName, time) {
  if (!this.tweets.has(tweetName)) {
    this.tweets.set(tweetName, []);
  }
  this.tweets.get(tweetName).push(time);
};

/**
 * @param {string} freq
 * @param {string} tweetName
 * @param {number} startTime
 * @param {number} endTime
 * @return {number[]}
 */
TweetCounts.prototype.getTweetCountsPerFrequency = function(freq, tweetName, startTime, endTime) {
  let interval;
  if (freq === 'minute') interval = 60;
  else if (freq === 'hour') interval = 3600;
  else interval = 86400;

  const count = Math.floor((endTime - startTime) / interval) + 1;
  const result = new Array(count).fill(0);

  if (this.tweets.has(tweetName)) {
    for (const time of this.tweets.get(tweetName)) {
      if (time >= startTime && time <= endTime) {
        const index = Math.floor((time - startTime) / interval);
        result[index]++;
      }
    }
  }

  return result;
};

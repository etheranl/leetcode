/**
 * @desc see:https://leetcode.com/problems/design-twitter/description/
 */

var Twitter = function () {
  this.time = 0;
  this.tweets = new Map();
  this.following = new Map();
};

/** 
 * @param {number} userId 
 * @param {number} tweetId
 * @return {void}
 */
Twitter.prototype.postTweet = function (userId, tweetId) {
  if (!this.tweets.has(userId)) this.tweets.set(userId, []);
  this.tweets.get(userId).push([this.time++, tweetId]);
};

/** 
 * @param {number} userId
 * @return {number[]}
 */
Twitter.prototype.getNewsFeed = function (userId) {
  const users = new Set(this.following.get(userId) || []);
  users.add(userId);
  const recent = [];
  for (const user of users) recent.push(...(this.tweets.get(user) || []).slice(-10));
  return recent.sort((a, b) => b[0] - a[0]).slice(0, 10).map((tweet) => tweet[1]);
};

/** 
 * @param {number} followerId 
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.follow = function (followerId, followeeId) {
  if (!this.following.has(followerId)) this.following.set(followerId, new Set());
  this.following.get(followerId).add(followeeId);
};

/** 
 * @param {number} followerId 
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.unfollow = function (followerId, followeeId) {
  if (this.following.has(followerId)) this.following.get(followerId).delete(followeeId);
};

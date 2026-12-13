# [355. 设计推特 (Design Twitter)](https://leetcode.cn/problems/design-twitter/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`链表`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-twitter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-twitter/description/) · [源码文件](./355%20Design%20Twitter.js)

## 题目描述

<p>设计一个简化版的推特(Twitter)，可以让用户实现发送推文，关注/取消关注其他用户，能够看见关注人（包括自己）的最近 <code>10</code> 条推文。</p>

<p>实现 <code>Twitter</code> 类：</p>

<ul>
	<li><code>Twitter()</code> 初始化简易版推特对象</li>
	<li><code>void postTweet(int userId, int tweetId)</code> 根据给定的 <code>tweetId</code> 和 <code>userId</code> 创建一条新推文。每次调用此函数都会使用一个不同的 <code>tweetId</code> 。</li>
	<li><code>List&lt;Integer&gt; getNewsFeed(int userId)</code> 检索当前用户新闻推送中最近&nbsp; <code>10</code> 条推文的 ID 。新闻推送中的每一项都必须是由用户关注的人或者是用户自己发布的推文。推文必须 <strong>按照时间顺序由最近到最远排序</strong> 。</li>
	<li><code>void follow(int followerId, int followeeId)</code> ID 为 <code>followerId</code> 的用户开始关注 ID 为 <code>followeeId</code> 的用户。</li>
	<li><code>void unfollow(int followerId, int followeeId)</code> ID 为 <code>followerId</code> 的用户不再关注 ID 为 <code>followeeId</code> 的用户。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Twitter", "postTweet", "getNewsFeed", "follow", "postTweet", "getNewsFeed", "unfollow", "getNewsFeed"]
[[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]
<strong>输出</strong>
[null, null, [5], null, null, [6, 5], null, [5]]

<strong>解释</strong>
Twitter twitter = new Twitter();
twitter.postTweet(1, 5); // 用户 1 发送了一条新推文 (用户 id = 1, 推文 id = 5)
twitter.getNewsFeed(1);  // 用户 1 的获取推文应当返回一个列表，其中包含一个 id 为 5 的推文
twitter.follow(1, 2);    // 用户 1 关注了用户 2
twitter.postTweet(2, 6); // 用户 2 发送了一个新推文 (推文 id = 6)
twitter.getNewsFeed(1);  // 用户 1 的获取推文应当返回一个列表，其中包含两个推文，id 分别为 -&gt; [6, 5] 。推文 id 6 应当在推文 id 5 之前，因为它是在 5 之后发送的
twitter.unfollow(1, 2);  // 用户 1 取消关注了用户 2
twitter.getNewsFeed(1);  // 用户 1 获取推文应当返回一个列表，其中包含一个 id 为 5 的推文。因为用户 1 已经不再关注用户 2</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= userId, followerId, followeeId &lt;= 500</code></li>
	<li><code>0 &lt;= tweetId &lt;= 10<sup>4</sup></code></li>
	<li>所有推特的 ID 都互不相同</li>
	<li><code>postTweet</code>、<code>getNewsFeed</code>、<code>follow</code> 和 <code>unfollow</code> 方法最多调用 <code>3 * 10<sup>4</sup></code> 次</li>
	<li>用户不能关注自己</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 实现发推、关注与最近十条动态。动态来自自己与关注者，须按时间倒序。每次全库扫描过大。
>
> 每用户存推文列表与关注集合，全局时间戳标每条推文。取动态时收集相关用户各自最近十条，再选时间最大的十条。关注/取关改集合即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Post, follow, and fetch the ten most recent tweets from a user and followees. A full scan of all tweets is wasteful.
>
> Store each user’s tweets and follow set, and stamp tweets with a global clock. A feed gathers the latest ten from each relevant user and keeps the ten newest. Follow/unfollow only edit the set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["处理发推、关注、取关或拉取动态请求"]) --> A{"当前请求类型?"}
    A -->|"postTweet"| B["全局时间戳自增并记录至用户推文表"]
    A -->|"follow/unfollow"| C["在关注者集合中添加或移除目标用户"]
    A -->|"getNewsFeed"| D["收集自己与关注者各自最近 10 条推文"]
    D --> E["按时间戳降序选出最多 10 条推文"]
    B --> Z(["操作完成"])
    C --> Z
    E --> Z
```

## 代码实现 / Implementation

> 源码：[355 Design Twitter.js](./355%20Design%20Twitter.js)

```javascript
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #355](https://leetcode.cn/problems/design-twitter/description/) · [LeetCode #355](https://leetcode.com/problems/design-twitter/description/)。

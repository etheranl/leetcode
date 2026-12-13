# [2254. 设计视频共享平台 (Design Video Sharing Platform) 🔒](https://leetcode.cn/problems/design-video-sharing-platform/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-video-sharing-platform/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-video-sharing-platform/description/) · [源码文件](./2254%20Design%20Video%20Sharing%20Platform.js)

## 题目描述

<p>你有一个视频分享平台，用户可以上传和删除视频。每个 <code>video</code> 都是&nbsp;<strong>字符串&nbsp;</strong>类型的数字，其中字符串的第 <code>i</code> 位表示视频中第 <code>i</code> 分钟的内容。例如，第一个数字表示视频中第 <code>0</code> 分钟的内容，第二个数字表示视频中第 <code>1</code> 分钟的内容，以此类推。视频的观众也可以喜欢和不喜欢视频。该平台会跟踪每个视频的&nbsp;<strong>观看次数</strong>、<strong>点赞次数&nbsp;</strong>和 <strong>不喜欢次数</strong>。</p>

<p>当视频上传时，它与最小可用整数 <code>videoId</code> 相关联，<code>videoId</code> 从 <code>0</code> 开始的。一旦一个视频被删除，与该视频关联的 <code>videoId</code> 就可以用于另一个视频。</p>

<p>实现 <code>VideoSharingPlatform</code> 类:</p>

<ul>
	<li><code>VideoSharingPlatform()</code> 初始化对象。</li>
	<li><code>int upload(String video)</code> 用户上传一个 <code>video</code>. 返回与视频相关联的<code>videoId</code> 。</li>
	<li><code>void remove(int videoId)</code>&nbsp;如果存在与 <code>videoId</code> 相关联的视频，则删除该视频。</li>
	<li><code>String watch(int videoId, int startMinute, int endMinute)</code> 如果有一个视频与 <code>videoId</code>&nbsp;相关联，则将该视频的观看次数增加 <code>1</code>，并返回视频字符串的子字符串，从 <code>startMinute</code> 开始，以 <code>min(endMinute, video.length - 1</code><code>)</code>(含边界) 结束。否则，返回 <code>"-1"</code>。</li>
	<li><code>void like(int videoId)</code> 如果存在与 <code>videoId</code> 相关联的视频，则将与 <code>videoId</code> 相关联的视频的点赞数增加 <code>1</code>。</li>
	<li><code>void dislike(int videoId)</code> 如果存在与 <code>videoId</code> 相关联的视频，则将与 <code>videoId</code> 相关联的视频上的不喜欢次数增加 <code>1</code>。</li>
	<li><code>int[] getLikesAndDislikes(int videoId)</code> 返回一个长度为 <code>2</code> ，<strong>下标从 0 开始 </strong>的整型数组，其中 <code>values[0]</code>&nbsp;是与 <code>videoId</code>&nbsp;相关联的视频上的点赞数，<code>values[1]</code> 是不喜欢数。如果没有与&nbsp;<code>videoId</code> 相关联的视频，则返回 <code>[-1]</code>。</li>
	<li><code>int getViews(int videoId)</code> 返回与&nbsp;<code>videoId</code> 相关联的视频的观看次数，如果没有与 <code>videoId</code>&nbsp;相关联的视频，返回 <code>-1</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入</strong>
["VideoSharingPlatform", "upload", "upload", "remove", "remove", "upload", "watch", "watch", "like", "dislike", "dislike", "getLikesAndDislikes", "getViews"]
[[], ["123"], ["456"], [4], [0], ["789"], [1, 0, 5], [1, 0, 1], [1], [1], [1], [1], [1]]
<strong>输出</strong>
[null, 0, 1, null, null, 0, "456", "45", null, null, null, [1, 2], 2]

<strong>解释</strong>
VideoSharingPlatform videoSharingPlatform = new VideoSharingPlatform();
videoSharingPlatform.upload("123");          // 最小的可用 videoId 是 0，所以返回 0。
videoSharingPlatform.upload("456");          // 最小的可用 videoId 是 1，所以返回 1。
videoSharingPlatform.remove(4);              // 没有与 videoId 4 相关联的视频，所以什么都不做。
videoSharingPlatform.remove(0);              // 删除与 videoId 0 关联的视频。
videoSharingPlatform.upload("789");          // 由于与 videoId 0 相关联的视频被删除，
                                             // 0 是最小的可用 videoId，所以返回 0。
videoSharingPlatform.watch(1, 0, 5);         // 与 videoId 1 关联的视频为 "456"。
                                             // 从分钟 0 到分钟 min(5,3 - 1)= 2 的视频为 "456"，因此返回 "456"。
videoSharingPlatform.watch(1, 0, 1);         // 与 videoId 1 关联的视频为 "456"。
                                             // 从分钟 0 到分钟 min(1,3 - 1)= 1 的视频为 "45"，因此返回 "45"。
videoSharingPlatform.like(1);                // 增加与 videoId 1 相关的视频的点赞数。
videoSharingPlatform.dislike(1);             // 增加与 videoId 1 相关联的视频的不喜欢的数量。
videoSharingPlatform.dislike(1);             // 增加与 videoId 1 相关联的视频的不喜欢的数量。
videoSharingPlatform.getLikesAndDislikes(1); // 在与 videoId 1 相关的视频中有 1 个喜欢和 2 个不喜欢，因此返回[1,2]。
videoSharingPlatform.getViews(1);            // 与 videoId 1 相关联的视频有 2 个观看数，因此返回2。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入</strong>
["VideoSharingPlatform", "remove", "watch", "like", "dislike", "getLikesAndDislikes", "getViews"]
[[], [0], [0, 0, 1], [0], [0], [0], [0]]
<strong>输出</strong>
[null, null, "-1", null, null, [-1], -1]

<strong>解释</strong>
VideoSharingPlatform videoSharingPlatform = new VideoSharingPlatform();
videoSharingPlatform.remove(0);              // 没有与 videoId 0 相关联的视频，所以什么都不做。
videoSharingPlatform.watch(0, 0, 1);         // 没有与 videoId 0 相关联的视频，因此返回 "-1"。
videoSharingPlatform.like(0);                // 没有与 videoId 0 相关联的视频，所以什么都不做。
videoSharingPlatform.dislike(0);             // 没有与 videoId 0 相关联的视频，所以什么都不做。
videoSharingPlatform.getLikesAndDislikes(0); // 没有与 videoId 0 相关联的视频，因此返回 [-1]。
videoSharingPlatform.getViews(0);            // 没有视频与 videoId 0 相关联，因此返回 -1。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= video.length &lt;= 10<sup>5</sup></code></li>
	<li>调用&nbsp;<code>upload</code>&nbsp;时所有&nbsp;<code>video.length</code>&nbsp;的总和不会超过&nbsp;<code>10<sup>5</sup></code></li>
	<li><code>video</code> 由数字组成</li>
	<li><code>0 &lt;= videoId &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= startMinute &lt; endMinute &lt; 10<sup>5</sup></code></li>
	<li><code>startMinute &lt; video.length</code></li>
	<li>调用&nbsp; <code>watch</code>&nbsp;时所有&nbsp;<code>endMinute - startMinute</code>&nbsp;的总和不会超过&nbsp;<code>10<sup>5</sup></code>。</li>
	<li>所有函数&nbsp;<strong>总共&nbsp;</strong>最多调用 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 平台要分配最小可用 $\textit{videoId}$，并支持删除后回收编号；观看、点赞与计数都按编号随机访问。调用次数 $10^5$，视频总长也是 $10^5$，线性扫描空闲编号不可行。
>
> 小根堆保存已释放的编号，再配一个递增的下一新编号：堆空则发新号，否则弹出堆顶。内容、观看、点赞、点踩放在哈希表里，删除时把编号丢回堆。观看返回子串 $[\textit{start},\min(\textit{end},|v|-1)]$。题面未附实现，按堆加哈希表即可满足复杂度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The platform must hand out the smallest free $\textit{videoId}$ and recycle ids on delete; watch, like, and counters are random-access by id. $10^5$ calls make a linear scan for a free id too slow.
>
> A min-heap holds recycled ids, plus a next-new-id counter. Content and statistics live in hash maps; delete pushes the id back. Watch returns the slice $[\textit{start},\min(\textit{end},|v|-1)]$. The tabs have no implementation; a heap plus maps meet the limits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化小根堆、递增 nextId 与哈希表"]) --> A{"调用哪种方法?"}
    A -->|"upload"| B["堆非空弹出最小 ID，否则发 nextId"]
    A -->|"remove"| C["删哈希表记录并将 ID 压回小根堆"]
    A -->|"watch / 互动"| D["按 videoId 读写哈希表切片或计数"]
    B --> Z(["返回操作结果"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

> 源码：[2254 Design Video Sharing Platform.js](./2254%20Design%20Video%20Sharing%20Platform.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-video-sharing-platform/description/
 */

var VideoSharingPlatform = function() {
  this.videos = new Map();
  this.availableIds = [];
  this.nextId = 0;
};

/**
 * @param {string} video
 * @return {number}
 */
VideoSharingPlatform.prototype.upload = function(video) {
  let videoId;
  if (this.availableIds.length > 0) {
    videoId = this.availableIds.shift();
  } else {
    videoId = this.nextId++;
  }

  this.videos.set(videoId, {
    content: video,
    views: 0,
    likes: 0,
    dislikes: 0
  });

  return videoId;
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.remove = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.delete(videoId);
    this.availableIds.push(videoId);
    this.availableIds.sort((a, b) => a - b);
  }
};

/**
 * @param {number} videoId
 * @param {number} startMinute
 * @param {number} endMinute
 * @return {string}
 */
VideoSharingPlatform.prototype.watch = function(videoId, startMinute, endMinute) {
  if (!this.videos.has(videoId)) {
    return '-1';
  }

  const videoData = this.videos.get(videoId);
  videoData.views++;

  const actualEndMinute = Math.min(endMinute, videoData.content.length - 1);
  return videoData.content.substring(startMinute, actualEndMinute + 1);
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.like = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.get(videoId).likes++;
  }
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.dislike = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.get(videoId).dislikes++;
  }
};

/**
 * @param {number} videoId
 * @return {number[]}
 */
VideoSharingPlatform.prototype.getLikesAndDislikes = function(videoId) {
  if (!this.videos.has(videoId)) {
    return [-1];
  }

  const videoData = this.videos.get(videoId);
  return [videoData.likes, videoData.dislikes];
};

/**
 * @param {number} videoId
 * @return {number}
 */
VideoSharingPlatform.prototype.getViews = function(videoId) {
  if (!this.videos.has(videoId)) {
    return -1;
  }

  return this.videos.get(videoId).views;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2254](https://leetcode.cn/problems/design-video-sharing-platform/description/) · [LeetCode #2254](https://leetcode.com/problems/design-video-sharing-platform/description/)。

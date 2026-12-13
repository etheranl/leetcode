# [1353. 最多可以参加的会议数目 (Maximum Number of Events That Can Be Attended)](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/description/) · [源码文件](./1353%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended.js)

## 题目描述

<p>给你一个数组&nbsp;<code>events</code>，其中&nbsp;<code>events[i] = [startDay<sub>i</sub>, endDay<sub>i</sub>]</code>&nbsp;，表示会议&nbsp;<code>i</code>&nbsp;开始于&nbsp;<code>startDay<sub>i</sub></code>&nbsp;，结束于&nbsp;<code>endDay<sub>i</sub></code>&nbsp;。</p>

<p>你可以在满足&nbsp;<code>startDay<sub>i</sub>&nbsp;&lt;= d &lt;= endDay<sub>i</sub></code><sub>&nbsp;</sub>中的任意一天&nbsp;<code>d</code>&nbsp;参加会议&nbsp;<code>i</code>&nbsp;。在任意一天&nbsp;<code>d</code>&nbsp;中只能参加一场会议。</p>

<p>请你返回你可以参加的&nbsp;<strong>最大&nbsp;</strong>会议数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="height: 267px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>events = [[1,2],[2,3],[3,4]]
<strong>输出：</strong>3
<strong>解释：</strong>你可以参加所有的三个会议。
安排会议的一种方案如上图。
第 1 天参加第一个会议。
第 2 天参加第二个会议。
第 3 天参加第三个会议。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>events= [[1,2],[2,3],[3,4],[1,2]]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​</p>

<ul>
	<li><code>1 &lt;= events.length &lt;= 10<sup>5</sup></code></li>
	<li><code>events[i].length == 2</code></li>
	<li><code>1 &lt;= startDay<sub>i</sub>&nbsp;&lt;= endDay<sub>i</sub>&nbsp;&lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 贪心 + 优先队列

> **思考**
>
> 每天只能参加一场，区间 $[s,e]$ 内任选一天。 $n$ 与天数均可达 $10^5$，按结束时间排序再暴力占天会偏慢。按天扫描：把当日开始的会议结束时间放入小根堆，弹出已过期的，再取出最早结束的一场参加。这样每天都留给剩余期限最短的会议。

我们用一个哈希表 $g$ 记录每个会议的开始和结束时间。键为会议的开始时间，值为一个列表，包含所有在该开始时间开始的会议的结束时间。用两个变量 $l$ 和 $r$ 分别记录会议的最小开始时间和最大结束时间。

对于从小到大每个在 $l$ 到 $r$ 的时间点 $s$，我们需要做以下操作：

1. 从优先队列中移除所有结束时间小于当前时间 $s$ 的会议。
2. 将所有开始时间等于当前时间 $s$ 的会议的结束时间加入优先队列中。
3. 如果优先队列不为空，则取出结束时间最小的会议，累加答案数，并从优先队列中移除该会议。

这样，我们可以确保在每个时间点 $s$，我们都能参加结束时间最早的会议，从而最大化参加的会议数。

时间复杂度 $O(M \log n)$，空间复杂度 $O(n)$。其中 $M$ 和 $n$ 分别为会议的最大结束时间和会议的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Greedy + Priority Queue

> **Thinking**
>
> One event per day, each event occupying any day in $[s,e]$. $n$ and the day range reach $10^5$, so sorting by end and scanning days naively is tight. Sweep by day: push endings that start today into a min-heap, drop expired ones, and attend the earliest-ending event. Each day is given to the most urgent remaining event.

We use a hash table $g$ to record the start and end times of each event. The key is the start time of the event, and the value is a list containing the end times of all events that start at that time. Two variables, $l$ and $r$, are used to record the minimum start time and the maximum end time among all events.

For each time point $s$ from $l$ to $r$ in increasing order, we perform the following steps:

1. Remove from the priority queue all events whose end time is less than the current time $s$.
2. Add the end times of all events that start at the current time $s$ to the priority queue.
3. If the priority queue is not empty, take out the event with the earliest end time, increment the answer count, and remove this event from the priority queue.

In this way, we ensure that at each time point $s$, we always attend the event that ends the earliest, thus maximizing the number of events attended.

The time complexity is $O(M \log n)$, and the space complexity is $O(n)$, where $M$ is the maximum end time and $n$ is the number of events.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入会议区间数组 events"]) --> A["按开始时间排序, 用小根堆维护已开始会议结束时间"]
    A --> B["按天数 day 从早到晚推进"]
    B --> C["将 start ≤ day 的会议结束时间入堆"]
    C --> D["弹出堆顶中 end 小于 day 的已过期会议"]
    D --> E{"堆非空?"}
    E -->|"是"| F["参加堆顶最早结束的会议, ans 加 1"]
    E -->|"否"| G["跳到下一场会议或结束"]
    F --> B
    G --> Z(["返回最多可参加会议数 ans"])
```

## 代码实现 / Implementation

> 源码：[1353 Maximum Number of Events That Can Be Attended.js](./1353%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/description/
 */

/**
 * @param {number[][]} events
 * @return {number}
 */
var maxEvents = function(events) {
  events.sort((a, b) => a[0] - b[0]);
  const heap = [];
  let result = 0;
  let eventIndex = 0;
  let currentDay = 1;

  while (eventIndex < events.length || heap.length) {
    while (eventIndex < events.length && events[eventIndex][0] <= currentDay) {
      heapPush(heap, events[eventIndex][1]);
      eventIndex++;
    }

    while (heap.length && heap[0] < currentDay) {
      heapPop(heap);
    }

    if (heap.length) {
      heapPop(heap);
      result++;
    }

    currentDay++;
  }

  function heapPush(arr, val) {
    arr.push(val);
    let i = arr.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (arr[parent] <= arr[i]) break;
      [arr[parent], arr[i]] = [arr[i], arr[parent]];
      i = parent;
    }
  }

  function heapPop(arr) {
    const result = arr[0];
    arr[0] = arr[arr.length - 1];
    arr.pop();
    let i = 0;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < arr.length && arr[left] < arr[smallest]) smallest = left;
      if (right < arr.length && arr[right] < arr[smallest]) smallest = right;
      if (smallest === i) break;
      [arr[i], arr[smallest]] = [arr[smallest], arr[i]];
      i = smallest;
    }
    return result;
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1353](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended/description/) · [LeetCode #1353](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/description/)。

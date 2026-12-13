# [2456. 最流行的视频创作者 (Most Popular Video Creator)](https://leetcode.cn/problems/most-popular-video-creator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/most-popular-video-creator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-popular-video-creator/description/) · [源码文件](./2456%20Most%20Popular%20Video%20Creator.js)

## 题目描述

<p>给你两个字符串数组 <code>creators</code> 和 <code>ids</code> ，和一个整数数组 <code>views</code> ，所有数组的长度都是 <code>n</code> 。平台上第 <code>i</code> 个视频者是&nbsp;<code>creator[i]</code> ，视频分配的 id 是 <code>ids[i]</code> ，且播放量为 <code>views[i]</code> 。</p>

<p>视频创作者的 <strong>流行度</strong> 是该创作者的 <strong>所有</strong> 视频的播放量的 <strong>总和</strong> 。请找出流行度 <strong>最高</strong> 创作者以及该创作者播放量 <strong>最大</strong> 的视频的 id 。</p>

<ul>
	<li>如果存在多个创作者流行度都最高，则需要找出所有符合条件的创作者。</li>
	<li>如果某个创作者存在多个播放量最高的视频，则只需要找出字典序最小的 <code>id</code> 。</li>
</ul>

<p>返回一个二维字符串数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer[i] = [creator<sub>i</sub>, id<sub>i</sub>]</code><em> </em>表示<em> </em><code>creator<sub>i</sub></code> 的流行度 <strong>最高</strong> 且其最流行的视频 id 是<em> </em><code>id<sub>i</sub></code><em> </em>，可以按任何顺序返回该结果<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>creators = ["alice","bob","alice","chris"], ids = ["one","two","three","four"], views = [5,10,5,4]
<strong>输出：</strong>[["alice","one"],["bob","two"]]
<strong>解释：</strong>
alice 的流行度是 5 + 5 = 10 。
bob 的流行度是 10 。
chris 的流行度是 4 。
alice 和 bob 是流行度最高的创作者。
bob 播放量最高的视频 id 为 "two" 。
alice 播放量最高的视频 id 是 "one" 和 "three" 。由于 "one" 的字典序比 "three" 更小，所以结果中返回的 id 是 "one" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>creators = ["alice","alice","alice"], ids = ["a","b","c"], views = [1,2,2]
<strong>输出：</strong>[["alice","b"]]
<strong>解释：</strong>
id 为 "b" 和 "c" 的视频都满足播放量最高的条件。
由于 "b" 的字典序比 "c" 更小，所以结果中返回的 id 是 "b" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == creators.length == ids.length == views.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= creators[i].length, ids[i].length &lt;= 5</code></li>
	<li><code>creators[i]</code> 和 <code>ids[i]</code> 仅由小写英文字母组成</li>
	<li><code>0 &lt;= views[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n \le 10^5$，按创作者聚合总播放量，并记录其播放最高、字典序最小的视频。哈希表 $\textit{cnt}$ 累加播放， $d$ 保存当前最优视频下标；再取总播放的最大值，筛出并列的创作者。

我们遍历三个数组，用哈希表 $\textit{cnt}$ 统计每个创作者的播放量总和，用哈希表 $d$ 记录每个创作者播放量最大的视频的下标。

然后，我们遍历哈希表 $\textit{cnt}$，找出最大的播放量 $mx$；接着再次遍历哈希表 $\textit{cnt}$，找出播放量为 $mx$ 的创作者，将其加入答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为视频数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> At $n\le 10^5$, aggregate views per creator and keep that creator's most viewed video (lexicographically smallest id on ties). $\textit{cnt}$ sums views; $d$ stores the best video index. Then take the maximum total and emit every creator that matches it.

We traverse the three arrays, use a hash table $\textit{cnt}$ to count the total play count for each creator, and use a hash table $d$ to record the index of the video with the highest play count for each creator.

Then, we traverse the hash table $\textit{cnt}$ to find the maximum play count $mx$; then we traverse the hash table $\textit{cnt}$ again to find the creators with a play count of $mx$, and add them to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of videos.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 creators、ids、views"]) --> A["遍历记录累加创作者总播放量 cnt"]
    A --> B["同步更新各创作者最佳视频下标 d[c]"]
    B --> C["求所有创作者中的最大总播放量 mx"]
    C --> D["遍历 cnt 筛选总播放量等于 mx 的创作者"]
    D --> E["收集创作者与最优视频 id 对"]
    E --> Z(["返回结果列表"])
```

## 代码实现 / Implementation

> 源码：[2456 Most Popular Video Creator.js](./2456%20Most%20Popular%20Video%20Creator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-popular-video-creator/description/
 */

/**
 * @param {string[]} creators
 * @param {string[]} ids
 * @param {number[]} views
 * @return {string[][]}
 */
function mostPopularCreator(creators, ids, views) {
    const cnt = new Map();
    const d = new Map();
    const n = ids.length;
    for(let k = 0; k < n; ++k){
        const [c, i, v] = [
            creators[k],
            ids[k],
            views[k]
        ];
        cnt.set(c, (cnt.get(c) ?? 0) + v);
        if (!d.has(c) || views[d.get(c)] < v || views[d.get(c)] === v && ids[d.get(c)] > i) {
            d.set(c, k);
        }
    }
    const mx = Math.max(...cnt.values());
    const ans = [];
    for (const [c, x] of cnt){
        if (x === mx) {
            ans.push([
                c,
                ids[d.get(c)]
            ]);
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2456](https://leetcode.cn/problems/most-popular-video-creator/description/) · [LeetCode #2456](https://leetcode.com/problems/most-popular-video-creator/description/)。

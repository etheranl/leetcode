# [3540. 访问所有房屋的最短时间 (Minimum Time to Visit All Houses) 🔒](https://leetcode.cn/problems/minimum-time-to-visit-all-houses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-visit-all-houses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/) · [源码文件](./3540%20Minimum%20Time%20to%20Visit%20All%20Houses.js)

## 题目描述

<p>给定两个整数数组&nbsp;<code>forward</code> 和&nbsp;<code>backward</code>，长度都为&nbsp;<code>n</code>。同时给定另一个整数数组&nbsp;<code>queries</code>。</p>

<p>有&nbsp;<code>n</code>&nbsp;个排列为环形的房屋。房屋通过道路以特殊方式相连：</p>

<ul>
	<li>对于所有的&nbsp;<code>0 &lt;= i &lt;= n - 2</code>，房屋&nbsp;<code>i</code>&nbsp;通过一条长度为&nbsp;<code>forward[i]</code>&nbsp;米的道路连接到房屋&nbsp;<code>i + 1</code>。另外，房屋&nbsp;<code>n - 1</code>&nbsp;通过一条长度为&nbsp;<code>forward[n - 1]</code>&nbsp;米的道路连接回房屋 0，形成一个环。</li>
	<li>对于所有的 <code>1 &lt;= i &lt;= n - 1</code>，房屋&nbsp;<code>i</code>&nbsp;通过一条长度为&nbsp;<code>backward[i]</code>&nbsp;米的道路连接到房屋&nbsp;<code>i - 1</code>。另外，房屋&nbsp;0 通过一条长度为&nbsp;<code>backward[0]</code>&nbsp;米的道路连接回房屋&nbsp;<code>n - 1</code>，形成一个环。</li>
</ul>

<p>你可以以 <strong>1</strong> 米每秒的速度行走。从房屋&nbsp;0 开始，找到按照&nbsp;<code>queries</code>&nbsp;指定的顺序访问每所房屋的 <strong>最小</strong> 时间。</p>

<p>返回访问房屋所需的 <strong>最短</strong> 总时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>forward = [1,4,4], backward = [4,1,2], queries = [1,2,0,2]</span></p>

<p><b>输出：</b>12</p>

<p><b>解释：</b></p>

<p>路径如下：<code><u>0</u><sup>(0)</sup> → <u>1</u><sup>(1)</sup> → <u>2</u><sup>(5)</sup> <u>→</u> 1<sup>(7)</sup> <u>→</u> <u>0</u><sup>(8)</sup> <u>→</u> <u>2</u><sup>(12)</sup></code>。</p>

<p><strong>注意：</strong>使用的&nbsp;<code>node<sup>(total time)</sup></code>&nbsp;符号，<code>→</code>&nbsp;表示前向道路，<code><u>→</u></code>&nbsp;表示反向道路。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">forward = [1,1,1,1], backward = [2,2,2,2], queries = [1,2,3,0]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>经过路径是&nbsp;<code><u>0</u> → <u>1</u> → <u>2</u> → <u>3</u> → <u>0</u></code>。每一步都在前向方向，需要 1 秒。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n == forward.length == backward.length</code></li>
	<li><code>1 &lt;= forward[i], backward[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= queries[i] &lt; n</code></li>
	<li><code>queries[i] != queries[i + 1]</code></li>
	<li><code>queries[0]</code>&nbsp;非 0。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 房屋在环上，正向与反向边权不同，需按 $\textit{queries}$ 顺序访问。 $n$、 $q \le 10^5$，不能每次绕环搜索。
>
> 预处理正向、反向的环前缀和后，两点之间取两方向较短者。沿查询序列累加相邻访问的最短弧长即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Houses sit on a cycle with different forward and backward weights, and $\textit{queries}$ must be visited in order. $n,q \le 10^5$ forbid searching the cycle each time.
>
> Prefix sums of the two directions give the shorter arc between any pair. Sum those arcs along the query sequence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正反向边权 forward、backward 与 queries"]) --> A["倍长数组预处理顺时针与逆时针前缀和"]
    A --> B["依次读取查询中的下一目标房屋"]
    B --> C["O(1) 计算顺时针与逆时针两段弧长"]
    C --> D["取较短方向弧长累加至总时间"]
    D --> Z(["返回访问全部房屋的最短时间"])
```

## 代码实现 / Implementation

> 源码：[3540 Minimum Time to Visit All Houses.js](./3540%20Minimum%20Time%20to%20Visit%20All%20Houses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/
 */

var minTotalTime = function(forward, backward, queries) {
  const n = forward.length;
  const pFwd = new Float64Array(2 * n + 1);
  const pBwd = new Float64Array(2 * n + 1);
  for (let i = 0; i < 2 * n; i++) {
    const idx = i < n ? i : i - n;
    pFwd[i + 1] = pFwd[i] + forward[idx];
    pBwd[i + 1] = pBwd[i] + backward[idx];
  }

  let ans = 0;
  let prev = 0;
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (prev > q) {
      ans += Math.min(pFwd[q + n] - pFwd[prev], pBwd[prev + 1] - pBwd[q + 1]);
    } else if (prev < q) {
      ans += Math.min(pFwd[q] - pFwd[prev], pBwd[prev + n + 1] - pBwd[q + 1]);
    }
    prev = q;
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3540](https://leetcode.cn/problems/minimum-time-to-visit-all-houses/description/) · [LeetCode #3540](https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/)。

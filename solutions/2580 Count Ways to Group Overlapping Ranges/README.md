# [2580. 统计将重叠区间合并成组的方案数 (Count Ways to Group Overlapping Ranges)](https://leetcode.cn/problems/count-ways-to-group-overlapping-ranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-group-overlapping-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/description/) · [源码文件](./2580%20Count%20Ways%20to%20Group%20Overlapping%20Ranges.js)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>ranges</code>&nbsp;，其中&nbsp;<code>ranges[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;表示&nbsp;<code>start<sub>i</sub></code>&nbsp;到&nbsp;<code>end<sub>i</sub></code>&nbsp;之间（包括二者）的所有整数都包含在第&nbsp;<code>i</code>&nbsp;个区间中。</p>

<p>你需要将&nbsp;<code>ranges</code>&nbsp;分成 <strong>两个</strong>&nbsp;组（可以为空），满足：</p>

<ul>
	<li>每个区间只属于一个组。</li>
	<li>两个有 <strong>交集</strong>&nbsp;的区间必须在 <strong>同一个&nbsp;</strong>组内。</li>
</ul>

<p>如果两个区间有至少 <strong>一个</strong>&nbsp;公共整数，那么这两个区间是 <b>有交集</b>&nbsp;的。</p>

<ul>
	<li>比方说，区间&nbsp;<code>[1, 3]</code> 和&nbsp;<code>[2, 5]</code>&nbsp;有交集，因为&nbsp;<code>2</code>&nbsp;和&nbsp;<code>3</code>&nbsp;在两个区间中都被包含。</li>
</ul>

<p>请你返回将 <code>ranges</code>&nbsp;划分成两个组的 <strong>总方案数</strong>&nbsp;。由于答案可能很大，将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>ranges = [[6,10],[5,15]]
<b>输出：</b>2
<b>解释：</b>
两个区间有交集，所以它们必须在同一个组内。
所以有两种方案：
- 将两个区间都放在第 1 个组中。
- 将两个区间都放在第 2 个组中。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>ranges = [[1,3],[10,20],[2,5],[4,8]]
<b>输出：</b>4
<b>解释：</b>
区间 [1,3] 和 [2,5] 有交集，所以它们必须在同一个组中。
同理，区间 [2,5] 和 [4,8] 也有交集，所以它们也必须在同一个组中。
所以总共有 4 种分组方案：
- 所有区间都在第 1 组。
- 所有区间都在第 2 组。
- 区间 [1,3] ，[2,5] 和 [4,8] 在第 1 个组中，[10,20] 在第 2 个组中。
- 区间 [1,3] ，[2,5] 和 [4,8] 在第 2 个组中，[10,20] 在第 1 个组中。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ranges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>ranges[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 计数 + 快速幂

> **思考**
>
> 两个区间只要有重叠就必须分到同一组，求分成两组的方案数。枚举 $2^n$ 种分配在 $n\le 10^5$ 下不可行。
>
> 重叠关系具有传递性：排序后合并，每个连通块必须整块放入某一组。块与块不相交，故每块独立选组，方案数为 $2^{\textit{cnt}}$，用快速幂取模。

我们可以先对区间进行排序，相交的区间进行合并，统计有多少个不相交的区间，记为 $\textit{cnt}$。

每个不相交的区间可以选择放在第一组或第二组，所以方案数为 $2^{\textit{cnt}}$。注意到 $2^{\textit{cnt}}$ 可能很大，所以需要对 $10^9 + 7$ 取模。这里可以使用快速幂求解。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为区间个数。

我们也可以不使用快速幂，一旦发现有新的不相交的区间，就将方案数乘 $2$ 后对 $10^9 + 7$ 取模。

## Solution Explanation (English)

### Solution 1: Sorting + Counting + Fast Power

> **Thinking**
>
> Overlapping ranges must share a group; we count ways to split into two groups. $2^n$ assignments are impossible at $n\le 10^5$.
>
> Overlap is transitive: after sorting and merging, each connected component must go entirely into one group. Components are independent, so the count is $2^{\textit{cnt}}$ modulo $10^9+7$.

We can first sort the intervals in the range, merge the overlapping intervals, and count the number of non-overlapping intervals, denoted as $\textit{cnt}$.

Each non-overlapping interval can be chosen to be put in the first group or the second group, so the number of plans is $2^{\textit{cnt}}$. Note that $2^{\textit{cnt}}$ may be very large, so we need to take modulo $10^9 + 7$. Here, we can use fast power to solve this problem.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of intervals.

Alternatively, we can also avoid using fast power. Once a new non-overlapping interval is found, we multiply the number of plans by 2 and take modulo $10^9 + 7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 ranges"]) --> A["按区间左端点 start 升序排序"]
    A --> B["初始化覆盖右界 mx=-1，方案数 ans=1"]
    B --> C["遍历每个区间 [start, end]"]
    C --> D{"start 大于 mx?"}
    D -->|"是"| E["发现新独立连通块，ans = ans × 2 mod M"]
    D -->|"否"| F["与前序区间重叠合并为同组"]
    E --> G["更新最远右界 mx = max(mx, end)"]
    F --> G
    G --> C
    C --> Z(["返回分组总方案数 ans"])
```

## 代码实现 / Implementation

> 源码：[2580 Count Ways to Group Overlapping Ranges.js](./2580%20Count%20Ways%20to%20Group%20Overlapping%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/description/
 */

/**
 * @param {number[][]} ranges
 * @return {number}
 */
function countWays(ranges) {
    ranges.sort((a, b)=>a[0] - b[0]);
    let mx = -1;
    let ans = 1;
    const mod = 10 ** 9 + 7;
    for (const [start, end] of ranges){
        if (start > mx) {
            ans = ans * 2 % mod;
        }
        mx = Math.max(mx, end);
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2580](https://leetcode.cn/problems/count-ways-to-group-overlapping-ranges/description/) · [LeetCode #2580](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/description/)。

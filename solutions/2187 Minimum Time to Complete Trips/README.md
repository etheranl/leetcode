# [2187. 完成旅途的最少时间 (Minimum Time to Complete Trips)](https://leetcode.cn/problems/minimum-time-to-complete-trips/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-complete-trips/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-complete-trips/description/) · [源码文件](./2187%20Minimum%20Time%20to%20Complete%20Trips.js)

## 题目描述

<p>给你一个数组&nbsp;<code>time</code>&nbsp;，其中&nbsp;<code>time[i]</code>&nbsp;表示第 <code>i</code>&nbsp;辆公交车完成 <strong>一趟</strong><strong>旅途</strong>&nbsp;所需要花费的时间。</p>

<p>每辆公交车可以 <strong>连续</strong> 完成多趟旅途，也就是说，一辆公交车当前旅途完成后，可以 <strong>立马开始</strong>&nbsp;下一趟旅途。每辆公交车 <strong>独立</strong>&nbsp;运行，也就是说可以同时有多辆公交车在运行且互不影响。</p>

<p>给你一个整数&nbsp;<code>totalTrips</code>&nbsp;，表示所有公交车&nbsp;<strong>总共</strong>&nbsp;需要完成的旅途数目。请你返回完成 <strong>至少</strong>&nbsp;<code>totalTrips</code>&nbsp;趟旅途需要花费的 <strong>最少</strong>&nbsp;时间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>time = [1,2,3], totalTrips = 5
<b>输出：</b>3
<strong>解释：</strong>
- 时刻 t = 1 ，每辆公交车完成的旅途数分别为 [1,0,0] 。
  已完成的总旅途数为 1 + 0 + 0 = 1 。
- 时刻 t = 2 ，每辆公交车完成的旅途数分别为 [2,1,0] 。
  已完成的总旅途数为 2 + 1 + 0 = 3 。
- 时刻 t = 3 ，每辆公交车完成的旅途数分别为 [3,1,1] 。
  已完成的总旅途数为 3 + 1 + 1 = 5 。
所以总共完成至少 5 趟旅途的最少时间为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>time = [2], totalTrips = 1
<b>输出：</b>2
<strong>解释：</strong>
只有一辆公交车，它将在时刻 t = 2 完成第一趟旅途。
所以完成 1 趟旅途的最少时间为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= time.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= time[i], totalTrips &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 时刻 $t$ 内完成的旅途数为 $\sum \lfloor t/\textit{time}_i\rfloor$，该函数对 $t$ 单调，求最小的 $t$ 使得其不小于 $\textit{totalTrips}$。枚举 $t$ 的上界可达 $\min(\textit{time})\times\textit{totalTrips}$，线性扫描不可行。
>
> 在 $[0,mx)$ 上对「完成趟数」做二分，库函数 $\texttt{bisect\_left}$ 即找到最小可行时刻。
>
> 每次判定为对数组的一次线性求和。

我们注意到，如果我们能在 $t$ 时间内至少完成 $\textit{totalTrips}$ 趟旅途，那么在 $t' > t$ 时间内也能至少完成 $\textit{totalTrips}$ 趟旅途。因此我们可以使用二分查找的方法来找到最小的 $t$。

我们定义二分查找的左边界 $l = 1$，右边界 $r = \min(\textit{time}) \times \textit{totalTrips}$。每一次二分查找，我们计算中间值 $\textit{mid} = \frac{l + r}{2}$，然后计算在 $\textit{mid}$ 时间内能完成的旅途数目。如果这个数目大于等于 $\textit{totalTrips}$，那么我们将右边界缩小到 $\textit{mid}$，否则我们将左边界扩大到 $\textit{mid} + 1$。

最后返回左边界即可。

时间复杂度 $O(n \log(mk))$，空间复杂度 $O(1)$。其中 $n$ 和 $k$ 分别是数组 $\textit{time}$ 的长度和 $\textit{totalTrips}$，而 $m$ 是数组 $\textit{time}$ 中的最小值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Trips finished by time $t$ equal $\sum \lfloor t/\textit{time}_i\rfloor$, which is monotone in $t$. We want the least $t$ that reaches $\textit{totalTrips}$. The upper bound $\min(\textit{time})\times\textit{totalTrips}$ is too large to scan.
>
> Binary search that monotone function on $[0,mx)$; $\texttt{bisect\_left}$ returns the first feasible time.
>
> Each probe sums $n$ floors.

We notice that if we can complete at least $\textit{totalTrips}$ trips in $t$ time, then we can also complete at least $\textit{totalTrips}$ trips in $t' > t$ time. Therefore, we can use the method of binary search to find the smallest $t$.

We define the left boundary of the binary search as $l = 1$, and the right boundary as $r = \min(\textit{time}) \times \textit{totalTrips}$. For each binary search, we calculate the middle value $\textit{mid} = \frac{l + r}{2}$, and then calculate the number of trips that can be completed in $\textit{mid}$ time. If this number is greater than or equal to $\textit{totalTrips}$, then we reduce the right boundary to $\textit{mid}$, otherwise we increase the left boundary to $\textit{mid} + 1$.

Finally, return the left boundary.

The time complexity is $O(n \log(mk))$, and the space complexity is $O(1)$, where $n$ and $k$ are the length of the array $\textit{time}$ and $\textit{totalTrips}$ respectively, and $m$ is the minimum value in the array $\textit{time}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 time 与 totalTrips"]) --> A["设定二分上下界 left = 1，right = min(time) × totalTrips"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回 left"])
    B -->|"是"| C["取中点 mid，累加各车完成趟数 sum(⌊mid / time[i]⌋)"]
    C --> D{"完成趟数 ≥ totalTrips?"}
    D -->|"是"| E["收缩右界 right = mid"]
    D -->|"否"| F["收缩左界 left = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

> 源码：[2187 Minimum Time to Complete Trips.js](./2187%20Minimum%20Time%20to%20Complete%20Trips.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-complete-trips/description/
 */

/**
 * @param {number[]} time
 * @param {number} totalTrips
 * @return {number}
 */
function minimumTime(time, totalTrips) {
    let left = 1n;
    let right = BigInt(Math.min(...time)) * BigInt(totalTrips);
    while(left < right){
        const mid = left + right >> 1n;
        const cnt = time.reduce((acc, v)=>acc + mid / BigInt(v), 0n);
        if (cnt >= BigInt(totalTrips)) {
            right = mid;
        } else {
            left = mid + 1n;
        }
    }
    return Number(left);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2187](https://leetcode.cn/problems/minimum-time-to-complete-trips/description/) · [LeetCode #2187](https://leetcode.com/problems/minimum-time-to-complete-trips/description/)。

# [1751. 最多可以参加的会议数目 II (Maximum Number of Events That Can Be Attended II)](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/description/) | 源码：[JavaScript](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.js) · [Go](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.go) · [Rust](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.rs)

## 题目描述

<p>给你一个 <code>events</code> 数组，其中 <code>events[i] = [startDay<sub>i</sub>, endDay<sub>i</sub>, value<sub>i</sub>]</code> ，表示第 <code>i</code> 个会议在 <code>startDay<sub>i</sub></code><sub> </sub>天开始，第 <code>endDay<sub>i</sub></code> 天结束，如果你参加这个会议，你能得到价值 <code>value<sub>i</sub></code> 。同时给你一个整数 <code>k</code> 表示你能参加的最多会议数目。</p>

<p>你同一时间只能参加一个会议。如果你选择参加某个会议，那么你必须 <strong>完整</strong> 地参加完这个会议。会议结束日期是包含在会议内的，也就是说你不能同时参加一个开始日期与另一个结束日期相同的两个会议。</p>

<p>请你返回能得到的会议价值 <strong>最大和</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/screenshot-2021-01-11-at-60048-pm.png" style="width: 400px; height: 103px;" /></p>

<pre>
<b>输入：</b>events = [[1,2,4],[3,4,3],[2,3,1]], k = 2
<b>输出：</b>7
<strong>解释：</strong>选择绿色的活动会议 0 和 1，得到总价值和为 4 + 3 = 7 。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/screenshot-2021-01-11-at-60150-pm.png" style="width: 400px; height: 103px;" /></p>

<pre>
<b>输入：</b>events = [[1,2,4],[3,4,3],[2,3,10]], k = 2
<b>输出：</b>10
<b>解释：</b>参加会议 2 ，得到价值和为 10 。
你没法再参加别的会议了，因为跟会议 2 有重叠。你 <strong>不</strong> 需要参加满 k 个会议。</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/screenshot-2021-01-11-at-60703-pm.png" style="width: 400px; height: 126px;" /></strong></p>

<pre>
<b>输入：</b>events = [[1,1,1],[2,2,2],[3,3,3],[4,4,4]], k = 3
<b>输出：</b>9
<b>解释：</b>尽管会议互不重叠，你只能参加 3 个会议，所以选择价值最大的 3 个会议。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k <= events.length</code></li>
	<li><code>1 <= k * events.length <= 10<sup>6</sup></code></li>
	<li><code>1 <= startDay<sub>i</sub> <= endDay<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>1 <= value<sub>i</sub> <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二分查找

> **思考**
>
> 最多参加 $k$ 个不重叠会议，价值和最大。按开始时间排序后，选或不选当前会议，下一场可用二分定位。
>
> $\textit{dfs}(i,k)$ 表示从第 $i$ 场起还剩 $k$ 次机会。不选走 $i+1$；选则在结束日后二分第一个可参加的 $j$，并加上价值。记忆化避免重复状态。

我们先将会议按照开始时间从小到大排序，然后设计一个函数 $\textit{dfs}(i, k)$ 表示从第 $i$ 个会议开始，最多参加 $k$ 个会议的最大价值和。答案即为 $\textit{dfs}(0, k)$。

函数 $\textit{dfs}(i, k)$ 的计算过程如下：

如果不参加第 $i$ 个会议，那么最大价值和就是 $\textit{dfs}(i + 1, k)$；如果参加第 $i$ 个会议，我们可以通过二分查找，找到第一个开始时间大于第 $i$ 个会议结束时间的会议，记为 $j$，那么最大价值和就是 $\textit{dfs}(j, k - 1) + \textit{value}[i]$。取二者的较大值即可。即：

$$
\textit{dfs}(i, k) = \max(\textit{dfs}(i + 1, k), \textit{dfs}(j, k - 1) + \textit{value}[i])
$$

其中 $j$ 为第一个开始时间大于第 $i$ 个会议结束时间的会议，可以通过二分查找得到。

由于函数 $\textit{dfs}(i, k)$ 的计算过程中，会调用 $\textit{dfs}(i + 1, k)$ 和 $\textit{dfs}(j, k - 1)$，因此我们可以使用记忆化搜索，将计算过的值保存下来，避免重复计算。

时间复杂度 $O(n \log n + nk)$，空间复杂度 $O(nk)$。其中 $n$ 为会议数量。

## Solution Explanation (English)

### Solution 1: Memoization + Binary Search

> **Thinking**
>
> Attend at most $k$ non-overlapping events for maximum total value. After sorting by start time, we take or skip the current event and binary-search the next feasible one.
>
> $\textit{dfs}(i,k)$ is the best from event $i$ with $k$ slots left. Skipping goes to $i+1$; taking binary-searches the first start after this end and adds the value. Memoize the states.

First, we sort the events by their start time in ascending order. Then, we define a function $\textit{dfs}(i, k)$, which represents the maximum total value achievable by attending at most $k$ events starting from the $i$-th event. The answer is $\textit{dfs}(0, k)$.

The calculation process of the function $\textit{dfs}(i, k)$ is as follows:

If we do not attend the $i$-th event, the maximum value is $\textit{dfs}(i + 1, k)$. If we attend the $i$-th event, we can use binary search to find the first event whose start time is greater than the end time of the $i$-th event, denoted as $j$. Then, the maximum value is $\textit{dfs}(j, k - 1) + \textit{value}[i]$. We take the maximum of the two options:

$$
\textit{dfs}(i, k) = \max(\textit{dfs}(i + 1, k), \textit{dfs}(j, k - 1) + \textit{value}[i])
$$

Here, $j$ is the index of the first event whose start time is greater than the end time of the $i$-th event, which can be found using binary search.

Since the calculation of $\textit{dfs}(i, k)$ involves calls to $\textit{dfs}(i + 1, k)$ and $\textit{dfs}(j, k - 1)$, we can use memoization to store the computed values and avoid redundant calculations.

The time complexity is $O(n \log n + nk)$, and the space complexity is $O(nk)$, where $n$ is the number of events.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 events 与 k"]) --> A["按开始时间升序排序 events"]
    A --> B["记忆化 dfs(i, k): 第 i 场剩 k 次"]
    B --> C{"i ≥ n 或 k ≤ 0?"}
    C -->|"是"| Z(["返回 0"])
    C -->|"否"| D["二分首个开始时间大于 events[i][1] 的 j"]
    D --> E["状态转移: max(dfs(i+1, k), val[i]+dfs(j, k-1))"]
    E --> F(["存入 f[i][k] 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1751 Maximum Number of Events That Can Be Attended II.js](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/description/
 */

/**
 * @param {number[][]} events
 * @param {number} k
 * @return {number}
 */
function maxValue(events, k) {
    events.sort((a, b)=>a[0] - b[0]);
    const n = events.length;
    const f = Array.from({
        length: n
    }, ()=>Array(k + 1).fill(0));
    const dfs = (i, k)=>{
        if (i >= n || k <= 0) {
            return 0;
        }
        if (f[i][k] > 0) {
            return f[i][k];
        }
        const ed = events[i][1], val = events[i][2];
        let left = i + 1, right = n;
        while(left < right){
            const mid = left + right >> 1;
            if (events[mid][0] > ed) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        const p = left;
        f[i][k] = Math.max(dfs(i + 1, k), dfs(p, k - 1) + val);
        return f[i][k];
    };
    return dfs(0, k);
}
```

### Go

> 源码：[1751 Maximum Number of Events That Can Be Attended II.go](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/description/

func maxValue(events [][]int, k int) int {
	sort.Slice(events, func(i, j int) bool { return events[i][0] < events[j][0] })
	n := len(events)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	var dfs func(i, k int) int
	dfs = func(i, k int) int {
		if i >= n || k <= 0 {
			return 0
		}
		if f[i][k] > 0 {
			return f[i][k]
		}
		j := sort.Search(n, func(h int) bool { return events[h][0] > events[i][1] })
		ans := max(dfs(i+1, k), dfs(j, k-1)+events[i][2])
		f[i][k] = ans
		return ans
	}
	return dfs(0, k)
}
```

### Rust

> 源码：[1751 Maximum Number of Events That Can Be Attended II.rs](./1751%20Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/description/

impl Solution {
    pub fn max_value(mut events: Vec<Vec<i32>>, k: i32) -> i32 {
        events.sort_by_key(|e| e[0]);
        let n = events.len();
        let mut f = vec![vec![0; (k + 1) as usize]; n];

        fn dfs(i: usize, k: i32, events: &Vec<Vec<i32>>, f: &mut Vec<Vec<i32>>, n: usize) -> i32 {
            if i >= n || k <= 0 {
                return 0;
            }
            if f[i][k as usize] != 0 {
                return f[i][k as usize];
            }
            let j = search(events, events[i][1], i + 1, n);
            let ans = dfs(i + 1, k, events, f, n).max(dfs(j, k - 1, events, f, n) + events[i][2]);
            f[i][k as usize] = ans;
            ans
        }

        fn search(events: &Vec<Vec<i32>>, x: i32, lo: usize, n: usize) -> usize {
            let mut l = lo;
            let mut r = n;
            while l < r {
                let mid = (l + r) / 2;
                if events[mid][0] > x {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            l
        }

        dfs(0, k, &events, &mut f, n)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1751](https://leetcode.cn/problems/maximum-number-of-events-that-can-be-attended-ii/description/) · [LeetCode #1751](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/description/)。

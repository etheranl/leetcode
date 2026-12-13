# [3538. 合并得到最小旅行时间 (Merge Operations for Minimum Travel Time)](https://leetcode.cn/problems/merge-operations-for-minimum-travel-time/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-operations-for-minimum-travel-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/) | 源码：[JavaScript](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.js) · [Go](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.go) · [Rust](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.rs)

## 题目描述

<p data-end="452" data-start="24">给你一个长度为 <code>l</code> 公里的直路，一个整数 <code>n</code>，一个整数 <code>k</code>&nbsp;和 <strong>两个</strong>&nbsp;长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>position</code> 和 <code>time</code>&nbsp;。</p>

<p data-end="452" data-start="24">数组 <code>position</code> 列出了路标的位置（单位：公里），并且是 <strong>严格</strong> 升序排列的（其中 <code>position[0] = 0</code> 且 <code>position[n - 1] = l</code>）。</p>

<p data-end="452" data-start="24">每个 <code>time[i]</code> 表示从 <code>position[i]</code> 到 <code>position[i + 1]</code> 之间行驶&nbsp;1 公里所需的时间（单位：分钟）。</p>

<p data-end="593" data-start="454">你 <strong>必须</strong> 执行 <strong>恰好</strong> <code>k</code> 次合并操作。在一次合并中，你可以选择两个相邻的路标，下标为 <code>i</code> 和 <code>i + 1</code>（其中 <code>i &gt; 0</code> 且 <code>i + 1 &lt; n</code>），并且：</p>

<ul data-end="701" data-start="595">
	<li data-end="624" data-start="595">更新索引为 <code>i + 1</code> 的路标，使其时间变为 <code>time[i] + time[i + 1]</code>。</li>
	<li data-end="624" data-start="595">删除索引为 <code>i</code> 的路标。</li>
</ul>

<p data-end="846" data-start="703">返回经过 <strong>恰好</strong> <code>k</code> 次合并后从 0 到 <code>l</code> 的 <strong>最小</strong><strong>总</strong><strong>旅行时间</strong>（单位：分钟）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">l = 10, n = 4, k = 1, position = [0,3,8,10], time = [5,8,3,6]</span></p>

<p><strong>输出:</strong> <span class="example-io">62</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li data-end="121" data-start="11">
	<p data-end="121" data-start="13">合并下标为 1 和 2 的路标。删除下标为 1 的路标，并将下标为 2 的路标的时间更新为 <code>8 + 3 = 11</code>。</p>
	</li>
	<li data-end="144" data-start="15">合并后：
	<ul>
		<li data-end="214" data-start="145"><code>position</code> 数组：<code>[0, 8, 10]</code></li>
		<li data-end="214" data-start="145"><code>time</code> 数组：<code>[5, 11, 6]</code></li>
		<li data-end="214" data-start="145" style="opacity: 0">&nbsp;</li>
	</ul>
	</li>
	<li data-end="214" data-start="145">
	<table data-end="386" data-start="231" style="border: 1px solid black;">
		<thead data-end="269" data-start="231">
			<tr data-end="269" data-start="231">
				<th data-end="241" data-start="231" style="border: 1px solid black;">路段</th>
				<th data-end="252" data-start="241" style="border: 1px solid black;">距离（公里）</th>
				<th data-end="260" data-start="252" style="border: 1px solid black;">每公里时间（分钟）</th>
				<th data-end="269" data-start="260" style="border: 1px solid black;">路段旅行时间（分钟）</th>
			</tr>
		</thead>
		<tbody data-end="386" data-start="309">
			<tr data-end="347" data-start="309">
				<td style="border: 1px solid black;">0 → 8</td>
				<td style="border: 1px solid black;">8</td>
				<td style="border: 1px solid black;">5</td>
				<td style="border: 1px solid black;">8 × 5 = 40</td>
			</tr>
			<tr data-end="386" data-start="348">
				<td style="border: 1px solid black;">8 → 10</td>
				<td style="border: 1px solid black;">2</td>
				<td style="border: 1px solid black;">11</td>
				<td style="border: 1px solid black;">2 × 11 = 22</td>
			</tr>
		</tbody>
	</table>
	</li>
	<li data-end="214" data-start="145">总旅行时间：<code>40 + 22 = 62</code> ，这是执行 1 次合并后的最小时间。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">l = 5, n = 5, k = 1, position = [0,1,2,3,5], time = [8,3,9,3,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">34</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li data-end="567" data-start="438">合并下标为 1 和 2 的路标。删除下标为 1 的路标，并将下标为 2 的路标的时间更新为 <code>3 + 9 = 12</code>。</li>
	<li data-end="755" data-start="568">合并后：
	<ul>
		<li data-end="755" data-start="568"><code>position</code> 数组：<code>[0, 2, 3, 5]</code></li>
		<li data-end="755" data-start="568"><code>time</code> 数组：<code>[8, 12, 3, 3]</code></li>
		<li data-end="755" data-start="568" style="opacity: 0">&nbsp;</li>
	</ul>
	</li>
	<li data-end="755" data-start="568">
	<table data-end="966" data-start="772" style="border: 1px solid black;">
		<thead data-end="810" data-start="772">
			<tr data-end="810" data-start="772">
				<th data-end="782" data-start="772" style="border: 1px solid black;">路段</th>
				<th data-end="793" data-start="782" style="border: 1px solid black;">距离（公里）</th>
				<th data-end="801" data-start="793" style="border: 1px solid black;">每公里时间（分钟）</th>
				<th data-end="810" data-start="801" style="border: 1px solid black;">路段旅行时间（分钟）</th>
			</tr>
		</thead>
		<tbody data-end="966" data-start="850">
			<tr data-end="888" data-start="850">
				<td style="border: 1px solid black;">0 → 2</td>
				<td style="border: 1px solid black;">2</td>
				<td style="border: 1px solid black;">8</td>
				<td style="border: 1px solid black;">2 × 8 = 16</td>
			</tr>
			<tr data-end="927" data-start="889">
				<td style="border: 1px solid black;">2 → 3</td>
				<td style="border: 1px solid black;">1</td>
				<td style="border: 1px solid black;">12</td>
				<td style="border: 1px solid black;">1 × 12 = 12</td>
			</tr>
			<tr data-end="966" data-start="928">
				<td style="border: 1px solid black;">3 → 5</td>
				<td style="border: 1px solid black;">2</td>
				<td style="border: 1px solid black;">3</td>
				<td style="border: 1px solid black;">2 × 3 = 6</td>
			</tr>
		</tbody>
	</table>
	</li>
	<li data-end="755" data-start="568">总旅行时间：<code>16 + 12 + 6 = 34</code>&nbsp;，这是执行 1 次合并后的最小时间。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li data-end="35" data-start="15"><code>1 &lt;= l &lt;= 10<sup>5</sup></code></li>
	<li data-end="52" data-start="36"><code>2 &lt;= n &lt;= min(l + 1, 50)</code></li>
	<li data-end="81" data-start="53"><code>0 &lt;= k &lt;= min(n - 2, 10)</code></li>
	<li data-end="81" data-start="53"><code>position.length == n</code></li>
	<li data-end="81" data-start="53"><code>position[0] = 0</code> 和 <code>position[n - 1] = l</code></li>
	<li data-end="200" data-start="80"><code>position</code> 是严格升序排列的。</li>
	<li data-end="81" data-start="53"><code>time.length == n</code></li>
	<li data-end="81" data-start="53"><code>1 &lt;= time[i] &lt;= 100​</code></li>
	<li data-end="81" data-start="53"><code>1 &lt;= sum(time) &lt;= 100</code>​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n \le 50$ 且必须恰好合并 $k \le 10$ 次，枚举合并顺序过多。合并后一段的行驶速度是被并入的 $\textit{time}$ 之和，路程由相邻保留路标的 $\textit{position}$ 差决定。
>
> 定义在某个路标结束、已用若干次合并、当前段速度来自一段连续 $\textit{time}$ 之和时的最小旅行时间，枚举本段覆盖的路标个数转移。 $n$ 与 $k$ 均小，三维 DP 可行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n \le 50$ and we must merge exactly $k \le 10$ times, so the merge order cannot be enumerated. After a merge the speed of a segment is the sum of the merged $\textit{time}$ values, and distance is the gap between surviving $\textit{position}$s.
>
> DP on the last kept landmark, the number of merges used, and the speed inherited from a contiguous $\textit{time}$ sum. Enumerate how many landmarks the current segment swallows. The three dimensions fit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 l、n、k、position 与 time"]) --> A["预处理时间数组前缀和 prefix"]
    A --> B["定义三维 DP 记录位置、已合并数与当前段和"]
    B --> C["枚举下一保留路标并计算合并次数消耗"]
    C --> D["以段内速度乘区间距离差转移最小耗时"]
    D --> E["取终点且恰好合并 k 次状态的最小值"]
    E --> Z(["返回最小旅行时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3538 Merge Operations for Minimum Travel Time.js](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/
 */

/**
 * @param {number} l
 * @param {number} n
 * @param {number} k
 * @param {number[]} position
 * @param {number[]} time
 * @return {number}
 */
var minTravelTime = function(l, n, k, position, time) {
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + time[i];

  let dp = Array.from({ length: n }, () => new Map());
  dp[0].set(time[0], 0);

  for (let cnt = 2; cnt <= n - k; cnt++) {
    const next = Array.from({ length: n }, () => new Map());
    const maxI = cnt - 1 + k;
    for (let i = cnt - 1; i <= maxI; i++) {
      const targetMap = next[i];
      for (let j = cnt - 2; j < i; j++) {
        const srcMap = dp[j];
        if (srcMap.size === 0) continue;
        const dist = position[i] - position[j];
        const nt = prefix[i + 1] - prefix[j + 1];
        let best = targetMap.has(nt) ? targetMap.get(nt) : Infinity;
        for (const [t, cost] of srcMap) {
          const cand = cost + dist * t;
          if (cand < best) best = cand;
        }
        targetMap.set(nt, best);
      }
    }
    dp = next;
  }

  let ans = Infinity;
  for (const cost of dp[n - 1].values()) {
    if (cost < ans) ans = cost;
  }
  return ans;
};
```

### Go

> 源码：[3538 Merge Operations for Minimum Travel Time.go](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.go)

```go
// @desc see:https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/

import "math"
func minTravelTime1(_, n, K int, position, time []int) int {
	s := make([]int, n)
	for i, t := range time[:n-1] { // time[n-1] 用不到
		s[i+1] = s[i] + t // 计算 time 的前缀和
	}

	memo := make([][][]int, n-1)
	for i := range memo {
		memo[i] = make([][]int, K+1)
		for j := range memo[i] {
			memo[i][j] = make([]int, K+1)
		}
	}
	var dfs func(int, int, int) int
	dfs = func(j, sz, leftK int) int {
		if j == n-1 { // 到达终点
			if leftK > 0 { // 不合法
				return math.MaxInt / 2 // 避免下面计算 r 的地方加法溢出
			}
			return 0
		}
		p := &memo[j][sz][leftK]
		if *p > 0 {
			return *p
		}
		res := math.MaxInt
		t := s[j+1] - s[j-sz] // 合并到 time[j] 的时间
		// 枚举下一个子数组 [j+1, k]
		for k := j + 1; k < min(n, j+2+leftK); k++ {
			r := dfs(k, k-j-1, leftK-(k-j-1)) + (position[k]-position[j])*t
			res = min(res, r)
		}
		*p = res
		return res
	}
	return dfs(0, 0, K) // 第一个子数组是 [0, 0]
}

func minTravelTime(_, n, K int, position, time []int) int {
	s := make([]int, n)
	for i, t := range time[:n-1] { // time[n-1] 用不到
		s[i+1] = s[i] + t // 计算 time 的前缀和
	}

	f := make([][][]int, n)
	for j := range f {
		f[j] = make([][]int, K+1)
		for sz := range f[j] {
			f[j][sz] = make([]int, K+1)
			for leftK := range f[j][sz] {
				f[j][sz][leftK] = math.MaxInt / 2
			}
		}
	}
	for sz := range K + 1 {
		f[n-1][sz][0] = 0
	}

	for j := n - 2; j >= 0; j-- { // 转移来源 k 比 j 大，所以要倒序
		for sz := range min(K, j) + 1 {
			t := s[j+1] - s[j-sz] // 合并到 time[j] 的时间
			for leftK := range min(K, n-2-j) + 1 {
				res := math.MaxInt
				// 枚举下一个子数组 [j+1, k]
				for k := j + 1; k <= j+1+leftK; k++ {
					r := f[k][k-j-1][leftK-(k-j-1)] + (position[k]-position[j])*t
					res = min(res, r)
				}
				f[j][sz][leftK] = res
			}
		}
	}
	return f[0][0][K] // 第一个子数组是 [0, 0]
}
```

### Rust

> 源码：[3538 Merge Operations for Minimum Travel Time.rs](./3538%20Merge%20Operations%20for%20Minimum%20Travel%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/

impl Solution {
    pub fn min_travel_time(_l: i32, n: i32, k: i32, position: Vec<i32>, time: Vec<i32>) -> i32 {
        let n = n as usize;
        let k_limit = k as usize;
        let mut s = vec![0i64; n];
        for i in 0..n - 1 {
            s[i + 1] = s[i] + time[i] as i64;
        }

        const INF: i64 = i64::MAX / 4;
        let mut f = vec![vec![vec![INF; k_limit + 1]; k_limit + 1]; n];
        for sz in 0..=k_limit {
            f[n - 1][sz][0] = 0;
        }

        for j in (0..=n - 2).rev() {
            for sz in 0..=k_limit.min(j) {
                let t = s[j + 1] - s[j - sz];
                for left_k in 0..=k_limit.min(n - 2 - j) {
                    let mut res = INF;
                    for nxt in (j + 1)..=(j + 1 + left_k) {
                        let r = f[nxt][nxt - j - 1][left_k - (nxt - j - 1)]
                            + (position[nxt] - position[j]) as i64 * t;
                        res = res.min(r);
                    }
                    f[j][sz][left_k] = res;
                }
            }
        }

        f[0][0][k_limit] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3538](https://leetcode.cn/problems/merge-operations-for-minimum-travel-time/description/) · [LeetCode #3538](https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/)。

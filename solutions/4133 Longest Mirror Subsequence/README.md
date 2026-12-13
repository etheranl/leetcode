# [4133. 最长镜像子序列 (Longest Mirror Subsequence)](https://leetcode.cn/problems/longest-mirror-subsequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-mirror-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-mirror-subsequence/description/) | 源码：[JavaScript](./4133%20Longest%20Mirror%20Subsequence.js) · [Go](./4133%20Longest%20Mirror%20Subsequence.go) · [Rust](./4133%20Longest%20Mirror%20Subsequence.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个&nbsp;<strong>非空</strong><strong>子序列&nbsp;</strong>的&nbsp;<strong>前半部分&nbsp;</strong>之和等于其&nbsp;<strong>后半部分&nbsp;</strong>之和，则称其为&nbsp;<strong>镜像子序列&nbsp;</strong>。</p>

<p>对于长度为&nbsp;<strong>奇数&nbsp;</strong>的子序列，在比较两部分之和时忽略 <strong>正中间&nbsp;</strong>的元素。特别地，长度为 1 的子序列始终是镜像子序列。</p>

<p>返回一个整数，表示 <code>nums</code> 中&nbsp;<strong>最长镜像子序列&nbsp;</strong>的<strong>长度</strong>。</p>

<p><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变剩余元素顺序所得到的新数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,-5,9,2,3,-4]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>其中一个最长镜像子序列是 <code>[4, -5, 9, 3, -4]</code>。</li>
	<li>它的前半部分是 <code>[4, -5]</code>，和为 <code>4 + (-5) = -1</code>。</li>
	<li>中间元素 9 被忽略。</li>
	<li>它的后半部分是 <code>[3, -4]</code>，和为 <code>3 + (-4) = -1</code>。</li>
	<li>因此，该子序列是一个长度为 5 的镜像子序列。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>整个数组就是一个镜像子序列。</li>
	<li>它的前半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>它的后半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>由于两部分之和相等，所以答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>不存在长度为 2 或 3 的镜像子序列，因此答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>-20 &lt;= nums[i] &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> $n$ 达到 $50$，枚举子序列是 $2^{n}$，无法通过。镜像只要求前半段之和等于后半段之和，奇数长度时正中间的数不计入，长度为 $1$ 时差天然是 $0$。
>
> 要最大化的是长度，约束是两半和的差。差为 $0$ 才是镜像，所以状态必须把这个差留下来。
>
> 在子数组 $\textit{nums}[i..j]$ 上做区间 DP。状态是该子数组中、两半和之差为 $d$ 的最长子序列。元素落在最小值与最大值之间，一半至多 $\lfloor\textit{len}/2\rfloor$ 个数，因此 $|d|$ 不超过 $\lfloor\textit{len}/2\rfloor\cdot v$，其中 $v$ 是最大值与最小值的差。用偏移 $m$ 把可能为负的差挪到下标中间。
>
> 丢掉左端点或右端点时差不变，答案来自短一格的区间。同时取走两端时，内层差加上 $\textit{nums}[i]-\textit{nums}[j]$，长度加 $2$。只取这两个端点则长度是 $2$。按区间长度从小到大滚动，上一层和上上层分别对应少一个端点、少两个端点。整个数组上差为 $0$ 的长度就是答案。

记 $v=\max(\textit{nums})-\min(\textit{nums})$， $m=\lfloor n/2\rfloor\cdot v$。两半和的差用下标 $k$ 存储，实际差值是 $k-m$。

$f(\textit{len},i,k)$ 表示子数组 $\textit{nums}[i..i+\textit{len}-1]$ 中，两半和之差对应下标 $k$ 的最长子序列长度。 $\textit{len}=1$ 时，每个起点在差 $0$ 处的长度是 $1$。

$\textit{len}$ 从 $2$ 增加到 $n$。对起点 $i$、右端点 $j=i+\textit{len}-1$，令 $\textit{delta}=\textit{nums}[i]-\textit{nums}[j]$。只取这两个端点，得到长度 $2$、差为 $\textit{delta}$。丢掉右端点或左端点时差不变，分别从 $f(\textit{len}-1,i,k)$ 和 $f(\textit{len}-1,i+1,k)$ 转移。同时取走两端时，内层子数组的差下标是 $k-\textit{delta}$，长度加 $2$。当前长度下只计算绝对值不超过 $\lfloor\textit{len}/2\rfloor\cdot v$ 的差。

答案是 $f(n,0,m)$，即整个数组上差为 $0$ 的最大长度。

时间复杂度 $O(n^{3}\times v)$，空间复杂度 $O(n^{2}\times v)$。其中 $n$ 是数组长度， $v$ 是 $\textit{nums}$ 最大值与最小值的差。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> $n$ reaches $50$, so enumerating subsequences is $2^{n}$ and does not fit. A mirror only requires the sum of the first half to equal the sum of the second half. The middle element of an odd-length subsequence is ignored, and a subsequence of length $1$ has difference $0$.
>
> The objective is the length, and the constraint is the difference of the two half sums. Only difference $0$ is a mirror, so the state has to keep that difference.
>
> Use interval DP on the subarray $\textit{nums}[i..j]$. The state is the longest subsequence in that subarray whose half-sum difference is $d$. Values lie between the minimum and the maximum, and one half has at most $\lfloor\textit{len}/2\rfloor$ elements, so $|d|$ is at most $\lfloor\textit{len}/2\rfloor\cdot v$, where $v$ is the difference between the maximum and the minimum. An offset $m$ moves a possibly negative difference into the middle of the index range.
>
> Dropping the left or the right endpoint leaves the difference unchanged and reads the answer from the interval that is one cell shorter. Taking both endpoints adds $\textit{nums}[i]-\textit{nums}[j]$ to the inner difference and adds $2$ to the length. Taking only those two endpoints gives length $2$. Intervals are rolled forward by length. The previous layer and the one before it are the intervals missing one endpoint and two endpoints. The length on the whole array with difference $0$ is the answer.

Let $v=\max(\textit{nums})-\min(\textit{nums})$ and $m=\lfloor n/2\rfloor\cdot v$. The half-sum difference is stored at index $k$, and the actual difference is $k-m$.

$f(\textit{len},i,k)$ is the longest subsequence of $\textit{nums}[i..i+\textit{len}-1]$ whose half-sum difference has index $k$. When $\textit{len}=1$, every start has length $1$ at difference $0$.

$\textit{len}$ runs from $2$ to $n$. For a start $i$ and a right end $j=i+\textit{len}-1$, let $\textit{delta}=\textit{nums}[i]-\textit{nums}[j]$. Taking only these two endpoints gives length $2$ and difference $\textit{delta}$. Dropping the right endpoint or the left endpoint leaves the difference unchanged, so the transitions are $f(\textit{len}-1,i,k)$ and $f(\textit{len}-1,i+1,k)$. Taking both endpoints uses the inner difference index $k-\textit{delta}$ and adds $2$ to the length. For the current length, only differences whose absolute value is at most $\lfloor\textit{len}/2\rfloor\cdot v$ are computed.

The answer is $f(n,0,m)$, the maximum length on the whole array with difference $0$.

The time complexity is $O(n^{3}\times v)$, and the space complexity is $O(n^{2}\times v)$, where $n$ is the length of the array and $v$ is the difference between the maximum and the minimum of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["估算两半和差最大偏移量 m = floor(n/2) × (max - min)"]
    A --> B["定义区间 DP 状态为子数组 [i..j] 差值 d 的最长子序列"]
    B --> C["自短到长枚举区间长度并尝试跳过端点或配对两端加入两半"]
    C --> D["更新当前差值槽位对应的最大长度"]
    D --> Z(["返回全区间差值偏移位上的最长长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4133 Longest Mirror Subsequence.js](./4133%20Longest%20Mirror%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-mirror-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestMirrorSubsequence(nums) {
    const n = nums.length;
    const mn = Math.min(...nums);
    const mx = Math.max(...nums);
    const v = mx - mn;
    const m = Math.floor(n / 2) * v;
    const w = m * 2 + 1;
    const inf = 1e9;
    let prev = Array.from({
        length: n
    }, ()=>Array(w).fill(-inf));
    for(let i = 0; i < n; i++){
        prev[i][m] = 1;
    }
    let prev2 = null;
    for(let len = 2; len <= n; len++){
        const sz = n - len + 1;
        const cur = Array.from({
            length: sz
        }, ()=>Array(w).fill(-inf));
        const bound = Math.floor(len / 2) * v;
        const lo = m - bound;
        const hi = m + bound;
        for(let i = 0; i < sz; i++){
            const j = i + len - 1;
            const delta = nums[i] - nums[j];
            cur[i][delta + m] = 2;
            for(let k = lo; k <= hi; k++){
                cur[i][k] = Math.max(cur[i][k], prev[i][k], prev[i + 1][k]);
                const kk = k - delta;
                if (len >= 3 && kk >= 0 && kk < w) {
                    cur[i][k] = Math.max(cur[i][k], prev2[i + 1][kk] + 2);
                }
            }
        }
        prev2 = prev;
        prev = cur;
    }
    return prev[0][m];
}
```

### Go

> 源码：[4133 Longest Mirror Subsequence.go](./4133%20Longest%20Mirror%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-mirror-subsequence/description/

func longestMirrorSubsequence(nums []int) int {
	n := len(nums)
	mn, mx := nums[0], nums[0]
	for _, x := range nums {
		mn = min(mn, x)
		mx = max(mx, x)
	}

	v := mx - mn
	m := n / 2 * v
	w := m*2 + 1
	const inf = 1000000000

	prev := make([][]int, n)
	for i := range prev {
		prev[i] = make([]int, w)
		for k := range prev[i] {
			prev[i][k] = -inf
		}
		prev[i][m] = 1
	}

	var prev2 [][]int

	for length := 2; length <= n; length++ {
		sz := n - length + 1
		cur := make([][]int, sz)
		for i := range cur {
			cur[i] = make([]int, w)
			for k := range cur[i] {
				cur[i][k] = -inf
			}
		}

		bound := length / 2 * v
		lo := m - bound
		hi := m + bound

		for i := 0; i < sz; i++ {
			j := i + length - 1
			delta := nums[i] - nums[j]
			cur[i][delta+m] = 2

			for k := lo; k <= hi; k++ {
				cur[i][k] = max(
					cur[i][k],
					prev[i][k],
					prev[i+1][k],
				)

				kk := k - delta
				if length >= 3 && kk >= 0 && kk < w {
					cur[i][k] = max(
						cur[i][k],
						prev2[i+1][kk]+2,
					)
				}
			}
		}

		prev2 = prev
		prev = cur
	}

	return prev[0][m]
}
```

### Rust

> 源码：[4133 Longest Mirror Subsequence.rs](./4133%20Longest%20Mirror%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-mirror-subsequence/description/

impl Solution {
    pub fn longest_mirror_subsequence(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mn = *nums.iter().min().unwrap();
        let mx = *nums.iter().max().unwrap();

        let v = (mx - mn) as usize;
        let m = (n / 2) * v;
        let w = m * 2 + 1;
        const INF: i32 = 1_000_000_000;

        let mut prev = vec![vec![-INF; w]; n];
        for row in &mut prev {
            row[m] = 1;
        }
        let mut prev2: Vec<Vec<i32>> = Vec::new();

        for length in 2..=n {
            let sz = n - length + 1;
            let mut cur = vec![vec![-INF; w]; sz];
            let bound = (length / 2) * v;
            let lo = m - bound;
            let hi = m + bound;

            for i in 0..sz {
                let j = i + length - 1;
                let delta = (nums[i] - nums[j]) as isize;
                cur[i][(m as isize + delta) as usize] = 2;

                for k in lo..=hi {
                    let mut best = cur[i][k].max(prev[i][k]).max(prev[i + 1][k]);
                    let kk = k as isize - delta;
                    if length >= 3 && kk >= 0 && (kk as usize) < w {
                        best = best.max(prev2[i + 1][kk as usize] + 2);
                    }
                    cur[i][k] = best;
                }
            }

            prev2 = prev;
            prev = cur;
        }

        prev[0][m]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4133](https://leetcode.cn/problems/longest-mirror-subsequence/description/) · [LeetCode #4133](https://leetcode.com/problems/longest-mirror-subsequence/description/)。

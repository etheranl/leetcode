# [3915. 距离至少为 K 的交替子序列的最大和 (Maximum Sum of Alternating Subsequence With Distance at Least K)](https://leetcode.cn/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/) | 源码：[JavaScript](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.js) · [Go](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.go) · [Rust](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>选择一个下标满足 <code>0 &lt;= i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>m</sub> &lt; n</code> 的<strong>&nbsp;子序列</strong>，并满足：</p>

<ul>
	<li>对于每个 <code>1 &lt;= t &lt; m</code>，都有 <code>i<sub>t+1</sub> - i<sub>t</sub> &gt;= k</code>。</li>
	<li>所选的值构成一个<strong>&nbsp;严格交替&nbsp;</strong>序列。换句话说，满足以下两种形式之一：
	<ul>
		<li><code>nums[i<sub>1</sub>] &lt; nums[i<sub>2</sub>] &gt; nums[i<sub>3</sub>] &lt; ...</code>，或</li>
		<li><code>nums[i<sub>1</sub>] &gt; nums[i<sub>2</sub>] &lt; nums[i<sub>3</sub>] &gt; ...</code></li>
	</ul>
	</li>
</ul>

<p>长度为 1 的&nbsp;<strong>子序列&nbsp;</strong>也被认为符合&nbsp;<strong>严格交替&nbsp;</strong>。一个<strong>&nbsp;有效&nbsp;</strong>子序列的得分为其所选元素值的<strong>&nbsp;总和</strong>。</p>

<p>返回一个整数，表示有效子序列可能取得的<strong>&nbsp;最大</strong><strong>得分</strong>。<br />
<br />
<strong>子序列&nbsp;</strong>是指通过删除原数组中的某些元素或不删除任何元素，并且不改变剩余元素相对顺序后得到的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,2], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择是下标 <code>[0, 2]</code>，对应的值为 <code>[5, 2]</code>。</p>

<ul>
	<li>距离条件成立，因为 <code>2 - 0 = 2 &gt;= k</code>。</li>
	<li>这些值严格交替，因为 <code>5 &gt; 2</code>。</li>
</ul>

<p>得分为 <code>5 + 2 = 7</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,5,4,2,4], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择是下标 <code>[0, 1, 3, 4]</code>，对应的值为 <code>[3, 5, 2, 4]</code>。</p>

<ul>
	<li>距离条件成立，因为任意两个相邻选中下标之差都至少为 <code>k = 1</code>。</li>
	<li>这些值严格交替，因为 <code>3 &lt; 5 &gt; 2 &lt; 4</code>。</li>
</ul>

<p>得分为 <code>3 + 5 + 2 + 4 = 14</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>唯一的有效子序列是 <code>[5]</code>。长度为 1 的子序列始终是严格交替的，因此得分为 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 树状数组

> **思考**
>
> 朴素子序列 DP 若枚举所有距离至少为 $k$ 的前驱，时间为 $O(n^2)$，在 $n\le 10^5$ 下无法接受。转移还带有「前驱更大 / 更小」的值域约束。
>
> 令 $f[i][0]$ 表示以 $i$ 结尾且当前为谷， $f[i][1]$ 表示当前为峰。谷只能接在更大的峰之后，峰只能接在更小的谷之后，且下标间隔至少 $k$。
>
> 两棵树状数组按离散化后的值域维护 $f[\cdot][0]$ 的前缀最大与 $f[\cdot][1]$ 的后缀最大。处理下标 $i$ 时，先把 $i-k$ 的状态插入树中再查询，这样参与转移的前驱天然满足距离至少为 $k$。

**状态定义**

定义 $f[i][0]$ 表示以下标 $i$ 结尾、且末位元素为**谷**（需要下一个更大才符合交替）的合法子序列最大和； $f[i][1]$ 表示以下标 $i$ 结尾、且末位元素为**峰**（需要下一个更小才符合交替）的合法子序列最大和。

**状态转移**

转移时枚举满足 $j \leq i - k$ 的前驱下标 $j$：

- 状态 $f[i][0]$（谷）：由 $f[j][1]$ 转移，需要 $\textit{nums}[j] > \textit{nums}[i]$，即查询值域 $(\textit{nums}[i],\ +\infty)$ 上 $f[\cdot][1]$ 的最大值：

$$f[i][0] = \textit{nums}[i] + \max\!\left(0,\ \max_{\substack{j \leq i-k \\ \textit{nums}[j] > \textit{nums}[i]}} f[j][1]\right)$$

- 状态 $f[i][1]$（峰）：由 $f[j][0]$ 转移，需要 $\textit{nums}[j] < \textit{nums}[i]$，即查询值域 $[1,\ \textit{nums}[i]-1]$ 上 $f[\cdot][0]$ 的最大值：

$$f[i][1] = \textit{nums}[i] + \max\!\left(0,\ \max_{\substack{j \leq i-k \\ \textit{nums}[j] < \textit{nums}[i]}} f[j][0]\right)$$

最终答案为 $\max_{0 \leq i < n}\max(f[i][0],\ f[i][1])$。

**优化**

上述转移涉及动态的值域前缀/后缀最大值查询，可以用两棵**树状数组**维护：

- 树状数组 $\textit{bit}_0$：以值为下标，维护 $f[\cdot][0]$ 的前缀最大值，用于查询 $\textit{nums}[j] < \textit{nums}[i]$ 的情况。
- 树状数组 $\textit{bit}_1$：以 $m + 1 - \textit{rank}$（ $m$ 为不同值个数）为倒置下标，维护 $f[\cdot][1]$ 的前缀最大值，等价于值域上的后缀最大值，用于查询 $\textit{nums}[j] > \textit{nums}[i]$ 的情况。

为了保证只有 $j \leq i - k$ 的下标才能参与转移，在处理第 $i$ 个元素时，先将第 $i - k$ 个元素的状态加入树状数组，再查询。

时间复杂度 $O(n \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 为数组长度， $m$ 为不同值的个数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Binary Indexed Tree

> **Thinking**
>
> A subsequence DP that enumerates every predecessor at least $k$ away is $O(n^2)$ and fails for $n\le 10^5$. Transfers also require the predecessor to be larger or smaller.
>
> Let $f[i][0]$ be the best alternating subsequence ending at $i$ as a valley, and $f[i][1]$ as a peak. A valley may follow only a larger peak, a peak only a smaller valley, and the indices must differ by at least $k$.
>
> Two Fenwick trees store prefix maxima of $f[\cdot][0]$ and suffix maxima of $f[\cdot][1]$ over the discretized value domain. At index $i$ we first insert the state at $i-k$, then query; every predecessor used in a transition is then at least $k$ away.

**State Definition**

Let $f[i][0]$ denote the maximum sum of a valid subsequence ending at index $i$ where the last element is a **valley** (the next element must be larger to maintain alternation), and $f[i][1]$ denote the maximum sum where the last element is a **peak** (the next element must be smaller).

**Transitions**

When transitioning, we enumerate a predecessor index $j$ satisfying $j \leq i - k$:

- State $f[i][0]$ (valley): transitions from $f[j][1]$, requiring $\textit{nums}[j] > \textit{nums}[i]$, i.e., query the maximum $f[\cdot][1]$ over the value range $(\textit{nums}[i],\ +\infty)$:

$$f[i][0] = \textit{nums}[i] + \max\!\left(0,\ \max_{\substack{j \leq i-k \\ \textit{nums}[j] > \textit{nums}[i]}} f[j][1]\right)$$

- State $f[i][1]$ (peak): transitions from $f[j][0]$, requiring $\textit{nums}[j] < \textit{nums}[i]$, i.e., query the maximum $f[\cdot][0]$ over the value range $[1,\ \textit{nums}[i]-1]$:

$$f[i][1] = \textit{nums}[i] + \max\!\left(0,\ \max_{\substack{j \leq i-k \\ \textit{nums}[j] < \textit{nums}[i]}} f[j][0]\right)$$

The final answer is $\max_{0 \leq i < n}\max(f[i][0],\ f[i][1])$.

**Optimization**

The transitions involve dynamic prefix/suffix maximum queries over a value domain, which can be maintained efficiently with two **Binary Indexed Trees (BITs)**:

- BIT $\textit{bit}_0$: indexed by value, maintains the prefix maximum of $f[\cdot][0]$, used to query cases where $\textit{nums}[j] < \textit{nums}[i]$.
- BIT $\textit{bit}_1$: indexed by $m + 1 - \textit{rank}$ (reversed, where $m$ is the number of distinct values), maintains the prefix maximum of $f[\cdot][1]$, equivalent to a suffix maximum over the value domain, used to query cases where $\textit{nums}[j] > \textit{nums}[i]$.

To ensure only indices $j \leq i - k$ participate in transitions, when processing index $i$, we first insert the state of index $i - k$ into the BITs, then query.

The time complexity is $O(n \log m)$, and the space complexity is $O(n + m)$, where $n$ is the length of the array and $m$ is the number of distinct values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与间距 k"]) --> A["分别建两棵值域树状数组 bit0 (谷值后缀/前缀最值) 与 bit1 (峰值最值)"]
    A --> B["顺序枚举当前下标 i"]
    B --> C{"i ≥ k?"}
    C -->|"是"| D["将下标 i - k 的谷峰状态 f[i-k][0] 与 f[i-k][1] 插入对应树状数组"]
    C -->|"否"| E["跳过延迟插入"]
    D --> F["查询更大峰接成新谷 f[i][0]，查询更小谷接成新峰 f[i][1]"]
    E --> F
    F --> B
    B -->|"全部下标处理完"| Z(["返回所有状态中的最大交替子序列和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3915 Maximum Sum of Alternating Subsequence With Distance at Least K.js](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxAlternatingSum = function(nums, k) {
  const n = nums.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const bit0 = new Float64Array(mx + 1);
  const bit1 = new Float64Array(mx + 1);
  const update = (bit, idx, val) => {
    for (let x = idx; x <= mx; x += x & -x) {
      if (val > bit[x]) bit[x] = val;
    }
  };
  const query = (bit, idx) => {
    let res = 0;
    for (let x = idx; x > 0; x -= x & -x) {
      if (bit[x] > res) res = bit[x];
    }
    return res;
  };

  const f0 = new Float64Array(n);
  const f1 = new Float64Array(n);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (i >= k) {
      const prevVal = nums[i - k];
      update(bit0, prevVal, f0[i - k]);
      update(bit1, mx + 1 - prevVal, f1[i - k]);
    }
    const x = nums[i];
    const v0 = x + query(bit1, mx - x);
    const v1 = x + query(bit0, x - 1);
    f0[i] = v0;
    f1[i] = v1;
    if (v0 > ans) ans = v0;
    if (v1 > ans) ans = v1;
  }
  return ans;
};
```

### Go

> 源码：[3915 Maximum Sum of Alternating Subsequence With Distance at Least K.go](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/

type fenwick []int64

func (f fenwick) update(i int, val int64) {
	for ; i < len(f); i += i & -i {
		f[i] = max(f[i], val)
	}
}

func (f fenwick) query(i int) (res int64) {
	for ; i > 0; i &= i - 1 {
		res = max(res, f[i])
	}
	return
}

func maxAlternatingSum(nums []int, k int) (ans int64) {
	sorted := slices.Clone(nums)
	slices.Sort(sorted)
	sorted = slices.Compact(sorted)
	m := len(sorted)
	bit0 := make(fenwick, m+1)
	bit1 := make(fenwick, m+1)
	n := len(nums)
	f := make([][2]int64, n)
	for i, x := range nums {
		if i >= k {
			r := sort.SearchInts(sorted, nums[i-k]) + 1
			bit0.update(r, f[i-k][0])
			bit1.update(m+1-r, f[i-k][1])
		}
		r := sort.SearchInts(sorted, x) + 1
		f[i][0] = int64(x) + bit1.query(m-r)
		f[i][1] = int64(x) + bit0.query(r-1)
		ans = max(ans, f[i][0], f[i][1])
	}
	return
}
```

### Rust

> 源码：[3915 Maximum Sum of Alternating Subsequence With Distance at Least K.rs](./3915%20Maximum%20Sum%20of%20Alternating%20Subsequence%20With%20Distance%20at%20Least%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>, k: i32) -> i64 {
        fn update(bit: &mut [i64], mut i: usize, val: i64) {
            while i < bit.len() {
                if val > bit[i] {
                    bit[i] = val;
                }
                i += i & i.wrapping_neg();
            }
        }

        fn query(bit: &[i64], mut i: usize) -> i64 {
            let mut res = 0_i64;
            while i > 0 {
                if bit[i] > res {
                    res = bit[i];
                }
                i &= i - 1;
            }
            res
        }

        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();
        let m = sorted.len();

        let mut bit0 = vec![0_i64; m + 1];
        let mut bit1 = vec![0_i64; m + 1];
        let n = nums.len();
        let k = k as usize;
        let mut f = vec![[0_i64; 2]; n];
        let mut ans = 0_i64;

        for i in 0..n {
            if i >= k {
                let r = sorted.binary_search(&nums[i - k]).unwrap() + 1;
                update(&mut bit0, r, f[i - k][0]);
                update(&mut bit1, m + 1 - r, f[i - k][1]);
            }
            let x = nums[i];
            let r = sorted.binary_search(&x).unwrap() + 1;
            f[i][0] = x as i64 + query(&bit1, m - r);
            f[i][1] = x as i64 + query(&bit0, r - 1);
            ans = ans.max(f[i][0]).max(f[i][1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3915](https://leetcode.cn/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/) · [LeetCode #3915](https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/)。

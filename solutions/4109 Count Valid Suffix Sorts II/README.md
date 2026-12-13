# [4109. 统计有效后缀排序的数量 II (Count Valid Suffix Sorts II)](https://leetcode.cn/problems/count-valid-suffix-sorts-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`字符串匹配`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-suffix-sorts-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/) | 源码：[JavaScript](./4109%20Count%20Valid%20Suffix%20Sorts%20II.js) · [Go](./4109%20Count%20Valid%20Suffix%20Sorts%20II.go) · [Rust](./4109%20Count%20Valid%20Suffix%20Sorts%20II.rs)

## 题目描述

<p>给你两个整数数组 <code>nums</code> 和 <code>target</code>，长度分别为 <code>n</code> 和 <code>m</code>，其中 <code>n &lt;= m</code>。</p>

<p>对于每个下标 <code>i</code>，考虑将原数组的&nbsp;<strong>后缀</strong> <code>nums[i..n - 1]</code> 按<strong>&nbsp;非递增顺序&nbsp;</strong>排序。</p>

<p>返回一个长度为 <code>m - n + 1</code> 的整数数组 <code>ans</code>，其中 <code>ans[k]</code> 表示使排序后的数组等于 <code>target[k..k + n - 1]</code> 的下标 <code>i</code> 的数量。</p>

<p>数组的&nbsp;<strong>后缀</strong>&nbsp;是从任意下标开始并延伸至数组末尾的<span data-keyword="subarray-nonempty">子数组</span>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3], target = [2,2,3,2,1,3,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1,0,0,0,1]</span></p>

<p><strong>解释：</strong></p>

<p>分别对从下标 0、1 和 2 开始的后缀排序，会依次得到 <code>[3, 2, 2]</code>、<code>[2, 3, 2]</code> 和 <code>[2, 2, 3]</code>。</p>

<ul>
	<li><code>k = 0</code>：选择 <code>i = 2</code> 可以得到 <code>[2, 2, 3]</code>。</li>
	<li><code>k = 1</code>：选择 <code>i = 1</code> 可以得到 <code>[2, 3, 2]</code>。</li>
	<li><code>k = 2, 3, 4</code>：均无法得到对应的子数组。</li>
	<li><code>k = 5</code>：选择 <code>i = 0</code> 可以得到 <code>[3, 2, 2]</code>。</li>
</ul>

<p>因此，答案为 <code>[1,1,0,0,0,1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,6,5], target = [5,6,5,5,6,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,0,2]</span></p>

<p><strong>解释：</strong></p>

<p>对从下标 0 开始的后缀排序，会得到 <code>[6, 5, 5]</code>；对从下标 1 或 2 开始的后缀排序，都会得到 <code>[5, 6, 5]</code>。</p>

<ul>
	<li><code>k = 0</code>：选择 <code>i = 1</code> 或 <code>i = 2</code> 可以得到 <code>[5, 6, 5]</code>。</li>
	<li><code>k = 1</code>：选择 <code>i = 0</code> 可以得到 <code>[6, 5, 5]</code>。</li>
	<li><code>k = 2</code>：无法得到 <code>[5, 5, 6]</code>。</li>
	<li><code>k = 3</code>：选择 <code>i = 1</code> 或 <code>i = 2</code> 可以得到 <code>[5, 6, 5]</code>。</li>
</ul>

<p>因此，答案为 <code>[2, 1, 0, 2]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == target.length</code></li>
	<li><code>1 &lt;= n &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Z 函数 + 滑动窗口 + 非递增前缀预处理

> **思考**
>
> 若对每个起始下标 $i$ 真的把后缀排序得到 $n$ 个新数组再去匹配 `target`，总长度高达 $O(n^2)$，必然超时。
>
> 观察窗口 $W_k = \textit{target}[k..k+n-1]$ 与「将 `nums` 的后缀 `nums[p..n-1]` 非递增排序后的结果」相等的充要条件：首先两者作为多重集必须完全相同；在此前提下，只要前 $p$ 个元素逐位匹配，剩余 $n - p$ 个元素的多重集自然相等，从而排序结果相等当且仅当窗口后缀 $W_k[p..n-1]$ 本身已经是非递增的。
>
> 这三个条件分别对应：定长滑动窗口维护频次差、Z 函数求最长公共前缀长度、线性预处理非递增段起点，三者结合即可在 $O(1)$ 内算出每个窗口的合法 $p$ 区间。

对每个长度为 $n$ 的窗口 $W_k = \textit{target}[k..i]$（其中 $i = k + n - 1$），下标 $p \in [0, n - 1]$ 合法当且仅当同时满足以下三个条件：

1. **多重集一致**：`nums` 与 `target[k..i]` 中每个元素的出现次数完全相同。
   - 维护频次差数组 `cnt`（大小为值域上限 $\textit{maxVal} + 1$），初始将 `nums` 中各元素计数加 $1$，并记录非零项个数 `nonZero`。
   - 窗口右移时，入窗元素 `target[i]` 对应 `cnt` 减 $1$，出窗元素 `target[k]` 对应 `cnt` 加 $1$，同步维护 `nonZero`。多重集一致等价于 `nonZero === 0`。

2. **前 $p$ 位完全匹配**：$\textit{nums}[0..p-1] = \textit{target}[k..k+p-1]$，即 $p \le \text{LCP}(\textit{nums}, \textit{target}[k..])$。
   - 构造拼接数组 $s = \textit{nums} + [0] + \textit{target}$（因所有元素 $\ge 1$，用 $0$ 作分隔符），跑一遍 **Z 算法（扩展 KMP）** 得到数组 `z`，则 `z[n + 1 + k]` 即为 $\text{LCP}(\textit{nums}, \textit{target}[k..])$。
   - 结合 $p \le n - 1$，得上界 $\textit{hi} = \min(z[n + 1 + k], n - 1)$。

3. **后 $n - p$ 位非递增**：$\textit{target}[k+p..i]$ 非递增。
   - 线性预处理数组 `prefix`，其中 `prefix[i]` 表示使得 `target[t..i]` 非递增的最小下标 $t$：若 $\textit{target}[i-1] \ge \textit{target}[i]$ 则 $\textit{prefix}[i] = \textit{prefix}[i-1]$，否则 $\textit{prefix}[i] = i$。
   - 于是要求 $k + p \ge \textit{prefix}[i]$，结合 $p \ge 0$，得下界 $\textit{lo} = \max(\textit{prefix}[i] - k, 0)$。

因此，当 `nonZero === 0` 时，合法的 $p$ 恰好构成整数区间 $[\textit{lo}, \textit{hi}]$，方案数为 $\max(0, \textit{hi} - \textit{lo} + 1)$；否则为 $0$。

时间复杂度 $O(n + m + U)$，空间复杂度 $O(n + m + U)$。其中 $n$ 和 $m$ 分别是 `nums` 与 `target` 的长度，$U = \max(\max(\textit{nums}), \max(\textit{target}))$。

## Solution Explanation (English)

### Solution 1: Z-Algorithm + Sliding Window + Non-Increasing Prefix Preprocessing

> **Thinking**
>
> Actually sorting the suffix for each starting index to produce $n$ new arrays and matching them against `target` would take $O(n^2)$ total length and time out.
>
> Observe the necessary and sufficient conditions for a window $W_k = \textit{target}[k..k+n-1]$ to equal "`nums` after sorting its suffix `nums[p..n-1]` in non-increasing order": first, both must have the exact same multiset of elements; under this condition, as long as the first $p$ elements match element-by-element, the multisets of the remaining $n - p$ elements automatically match, so their sorted results are equal if and only if the window's suffix $W_k[p..n-1]$ is already non-increasing.
>
> These three conditions correspond to maintaining frequency differences via a fixed-size sliding window, finding the longest common prefix via the Z-algorithm, and linearly preprocessing the start of non-increasing segments. Combining all three yields the valid range of $p$ for each window in $O(1)$ time.

For each window of length $n$, $W_k = \textit{target}[k..i]$ (where $i = k + n - 1$), an index $p \in [0, n - 1]$ is valid if and only if all three conditions hold:

1. **Identical multisets**: Each element appears the exact same number of times in `nums` and `target[k..i]`.
   - Maintain a frequency-difference array `cnt` (of size $\textit{maxVal} + 1$), initialized by adding $1$ for each element in `nums`, and track `nonZero`, the count of non-zero entries.
   - As the window shifts right, decrement `cnt` for the entering element `target[i]` and increment `cnt` for the leaving element `target[k]`, updating `nonZero` accordingly. Identical multisets are equivalent to `nonZero === 0`.

2. **Exact match on the first $p$ elements**: $\textit{nums}[0..p-1] = \textit{target}[k..k+p-1]$, i.e., $p \le \text{LCP}(\textit{nums}, \textit{target}[k..])$.
   - Construct the concatenated array $s = \textit{nums} + [0] + \textit{target}$ (using $0$ as a sentinel separator since all elements are $\ge 1$), and run the **Z-algorithm (Extended KMP)** to obtain array `z`. Then `z[n + 1 + k]` equals $\text{LCP}(\textit{nums}, \textit{target}[k..])$.
   - Combined with $p \le n - 1$, this gives the upper bound $\textit{hi} = \min(z[n + 1 + k], n - 1)$.

3. **Non-increasing last $n - p$ elements**: $\textit{target}[k+p..i]$ is non-increasing.
   - Linearly precompute an array `prefix`, where `prefix[i]` is the smallest index $t$ such that `target[t..i]` is non-increasing: if $\textit{target}[i-1] \ge \textit{target}[i]$ then $\textit{prefix}[i] = \textit{prefix}[i-1]$, otherwise $\textit{prefix}[i] = i$.
   - Thus we require $k + p \ge \textit{prefix}[i]$, which together with $p \ge 0$ gives the lower bound $\textit{lo} = \max(\textit{prefix}[i] - k, 0)$.

Therefore, when `nonZero === 0`, the valid values of $p$ form the exact integer interval $[\textit{lo}, \textit{hi}]$, contributing $\max(0, \textit{hi} - \textit{lo} + 1)$ to the answer; otherwise, it contributes $0$.

The time complexity is $O(n + m + U)$, and the space complexity is $O(n + m + U)$, where $n$ and $m$ are the lengths of `nums` and `target`, respectively, and $U = \max(\max(\textit{nums}), \max(\textit{target}))$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与长数组 target"]) --> A["拼接 nums 与 target 运行 Z 函数预处理公共前缀长度"]
    A --> B["预处理 target 每个位置的向左连续非递增段长"]
    B --> C["以长度 n 在 target 上滑动窗口并增量维护频次差集"]
    C --> D{"窗口多重集相同且 Z 值与非递增后缀条件同时满足?"}
    D -->|"是"| E["将当前窗口匹配结果计入答案数组"]
    D -->|"否"| C
    E --> C
    C -->|"滑窗结束"| Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4109 Count Valid Suffix Sorts II.js](./4109%20Count%20Valid%20Suffix%20Sorts%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number[]}
 */
var countSuffix = function(nums, target) {
  const n = nums.length, m = target.length;
  const sLen = n + 1 + m;
  const s = new Int32Array(sLen);
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    s[i] = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  s[n] = 0;
  for (let i = 0; i < m; i++) {
    s[n + 1 + i] = target[i];
    if (target[i] > maxVal) maxVal = target[i];
  }

  const z = new Int32Array(sLen);
  for (let i = 1, l = 0, r = 0; i < sLen; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < sLen && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  const prefix = new Int32Array(m);
  for (let i = 0; i + 1 < m; i++) {
    prefix[i + 1] = target[i] >= target[i + 1] ? prefix[i] : i + 1;
  }

  const cnt = new Int32Array(maxVal + 1);
  let nonZero = 0;
  for (let i = 0; i < n; i++) {
    if (cnt[nums[i]] === 0) nonZero++;
    cnt[nums[i]]++;
  }

  const result = new Array(m - n + 1);
  for (let i = 0; i < m; i++) {
    const x = target[i];
    if (cnt[x] === 0) nonZero++;
    cnt[x]--;
    if (cnt[x] === 0) nonZero--;

    const k = i - n + 1;
    if (k < 0) continue;

    if (nonZero === 0) {
      const hi = Math.min(z[n + 1 + k], n - 1);
      const lo = Math.max(prefix[i] - k, 0);
      result[k] = hi >= lo ? hi - lo + 1 : 0;
    } else {
      result[k] = 0;
    }

    const out = target[k];
    if (cnt[out] === 0) nonZero++;
    cnt[out]++;
    if (cnt[out] === 0) nonZero--;
  }
  return result;
};
```

### Go

> 源码：[4109 Count Valid Suffix Sorts II.go](./4109%20Count%20Valid%20Suffix%20Sorts%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/

func countSuffix(nums []int, target []int) []int {
	n, m := len(nums), len(target)
	sLen := n + 1 + m
	s := make([]int, sLen)
	maxVal := 0
	for i, x := range nums {
		s[i] = x
		if x > maxVal {
			maxVal = x
		}
	}
	s[n] = 0
	for i, x := range target {
		s[n+1+i] = x
		if x > maxVal {
			maxVal = x
		}
	}

	z := make([]int, sLen)
	for i, l, r := 1, 0, 0; i < sLen; i++ {
		if i <= r {
			z[i] = min(r-i+1, z[i-l])
		}
		for i+z[i] < sLen && s[z[i]] == s[i+z[i]] {
			z[i]++
		}
		if i+z[i]-1 > r {
			l, r = i, i+z[i]-1
		}
	}

	prefix := make([]int, m)
	for i := 0; i+1 < m; i++ {
		if target[i] >= target[i+1] {
			prefix[i+1] = prefix[i]
		} else {
			prefix[i+1] = i + 1
		}
	}

	cnt := make([]int, maxVal+1)
	nonZero := 0
	for _, x := range nums {
		if cnt[x] == 0 {
			nonZero++
		}
		cnt[x]++
	}

	result := make([]int, m-n+1)
	for i := 0; i < m; i++ {
		x := target[i]
		if cnt[x] == 0 {
			nonZero++
		}
		cnt[x]--
		if cnt[x] == 0 {
			nonZero--
		}

		k := i - n + 1
		if k < 0 {
			continue
		}

		if nonZero == 0 {
			hi := min(z[n+1+k], n-1)
			lo := max(prefix[i]-k, 0)
			if hi >= lo {
				result[k] = hi - lo + 1
			} else {
				result[k] = 0
			}
		} else {
			result[k] = 0
		}

		out := target[k]
		if cnt[out] == 0 {
			nonZero++
		}
		cnt[out]++
		if cnt[out] == 0 {
			nonZero--
		}
	}
	return result
}
```

### Rust

> 源码：[4109 Count Valid Suffix Sorts II.rs](./4109%20Count%20Valid%20Suffix%20Sorts%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/

impl Solution {
    pub fn count_suffix(nums: Vec<i32>, target: Vec<i32>) -> Vec<i32> {
        let (n, m) = (nums.len(), target.len());
        if m < n {
            return Vec::new();
        }
        let max_val = nums
            .iter()
            .chain(target.iter())
            .copied()
            .max()
            .unwrap_or(0) as usize;

        let s_len = n + 1 + m;
        let mut s = Vec::with_capacity(s_len);
        s.extend_from_slice(&nums);
        s.push(0);
        s.extend_from_slice(&target);

        let mut z = vec![0usize; s_len];
        let (mut l, mut r) = (0usize, 0usize);
        for i in 1..s_len {
            if i <= r {
                z[i] = (r - i + 1).min(z[i - l]);
            }
            while i + z[i] < s_len && s[z[i]] == s[i + z[i]] {
                z[i] += 1;
            }
            if i + z[i] > r + 1 {
                l = i;
                r = i + z[i] - 1;
            }
        }

        let mut prefix = vec![0usize; m];
        for i in 0..m.saturating_sub(1) {
            prefix[i + 1] = if target[i] >= target[i + 1] {
                prefix[i]
            } else {
                i + 1
            };
        }

        let mut cnt = vec![0i32; max_val + 1];
        let mut non_zero = 0usize;
        for &x in &nums {
            let ux = x as usize;
            if cnt[ux] == 0 {
                non_zero += 1;
            }
            cnt[ux] += 1;
        }

        let mut result = vec![0i32; m - n + 1];
        for i in 0..m {
            let x = target[i] as usize;
            if cnt[x] == 0 {
                non_zero += 1;
            }
            cnt[x] -= 1;
            if cnt[x] == 0 {
                non_zero -= 1;
            }

            if i + 1 < n {
                continue;
            }
            let k = i + 1 - n;

            if non_zero == 0 {
                let hi = z[n + 1 + k].min(n - 1);
                let lo = prefix[i].saturating_sub(k);
                result[k] = if hi >= lo { (hi - lo + 1) as i32 } else { 0 };
            }

            let out = target[k] as usize;
            if cnt[out] == 0 {
                non_zero += 1;
            }
            cnt[out] += 1;
            if cnt[out] == 0 {
                non_zero -= 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4109](https://leetcode.cn/problems/count-valid-suffix-sorts-ii/description/) · [LeetCode #4109](https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/)。

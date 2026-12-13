# [1191. K 次串联后最大子数组之和 (K-Concatenation Maximum Sum)](https://leetcode.cn/problems/k-concatenation-maximum-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/k-concatenation-maximum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-concatenation-maximum-sum/description/) | 源码：[JavaScript](./1191%20K-Concatenation%20Maximum%20Sum.js) · [Go](./1191%20K-Concatenation%20Maximum%20Sum.go) · [Rust](./1191%20K-Concatenation%20Maximum%20Sum.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>arr</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，通过重复&nbsp;<code>k</code>&nbsp;次来修改数组。</p>

<p>例如，如果&nbsp;<code>arr = [1, 2]</code>&nbsp;，<meta charset="UTF-8" />&nbsp;<code>k = 3</code>&nbsp;，那么修改后的数组将是 <code>[1, 2, 1, 2, 1, 2]</code> 。</p>

<p>返回修改后的数组中的最大的子数组之和。注意，子数组长度可以是 <code>0</code>，在这种情况下它的总和也是 <code>0</code>。</p>

<p>由于&nbsp;<strong>结果可能会很大</strong>，需要返回结果对&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;取&nbsp;<strong>模</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2], k = 3
<strong>输出：</strong>9
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,-2,1], k = 5
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [-1,-2], k = 7
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 分类讨论

> **思考**
>
> 数组重复 $k$ 次后的最大子段和，子段至多跨过整段重复。先在单份上做 Kadane 得 $\textit{mxSub}$，并记录最大前缀、最小前缀（从而得最大后缀）。 $k=1$ 时即为 $\textit{mxSub}$；否则还可取「前缀+后缀」，若总和为正还可再加中间 $k-2$ 个整段。 $k$ 可达 $10^5$，不能真正拼接。

我们记数组 $\textit{arr}$ 所有元素之和为 $s$，最大前缀和为 $\textit{mxPre}$，最小前缀和为 $\textit{miPre}$，最大子数组和为 $\textit{mxSub}$。

遍历数组 $\textit{arr}$，对于每个元素 $x$，我们更新 $s = s + x$, $\textit{mxPre} = \max(\textit{mxPre}, s)$, $\textit{miPre} = \min(\textit{miPre}, s)$, $\textit{mxSub} = \max(\textit{mxSub}, s - \textit{miPre})$。

接下来，我们考虑 $k$ 的取值情况：

- 当 $k = 1$ 时，答案为 $\textit{mxSub}$。
- 当 $k \ge 2$ 时，如果最大子数组横跨两个 $\textit{arr}$，那么答案为 $\textit{mxPre} + \textit{mxSuf}$，其中 $\textit{mxSuf} = s - \textit{miPre}$。
- 当 $k \ge 2$ 且 $s > 0$ 时，如果最大子数组横跨三个 $\textit{arr}$，那么答案为 $(k - 2) \times s + \textit{mxPre} + \textit{mxSuf}$。

最后，我们返回答案对 $10^9 + 7$ 取模的结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Case Discussion

> **Thinking**
>
> After repeating $\textit{arr}$ $k$ times, an optimal subarray spans at most the whole concatenation. Kadane on one copy gives $\textit{mxSub}$, plus the max prefix and min prefix (hence max suffix). For $k=1$ that is the answer; otherwise also consider prefix+suffix, and if the total is positive add $k-2$ full copies. $k$ can be $10^5$, so we never materialize the concatenation.

We denote the sum of all elements in the array $\textit{arr}$ as $s$, the maximum prefix sum as $\textit{mxPre}$, the minimum prefix sum as $\textit{miPre}$, and the maximum subarray sum as $\textit{mxSub}$.

We traverse the array $\textit{arr}$. For each element $x$, we update $s = s + x$, $\textit{mxPre} = \max(\textit{mxPre}, s)$, $\textit{miPre} = \min(\textit{miPre}, s)$, $\textit{mxSub} = \max(\textit{mxSub}, s - \textit{miPre})$.

Next, we consider the value of $k$:

- When $k = 1$, the answer is $\textit{mxSub}$.
- When $k \ge 2$, if the maximum subarray spans two $\textit{arr}$, then the answer is $\textit{mxPre} + \textit{mxSuf}$, where $\textit{mxSuf} = s - \textit{miPre}$.
- When $k \ge 2$ and $s > 0$, if the maximum subarray spans three $\textit{arr}$, then the answer is $(k - 2) \times s + \textit{mxPre} + \textit{mxSuf}$.

Finally, we return the result of the answer modulo $10^9 + 7$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k"]) --> A["Kadane 求单段最大子段和 maxSingle"]
    A --> B{"k 等于 1?"}
    B -->|"是"| Z(["返回 maxSingle 模 1e9+7"])
    B -->|"否"| C["求双倍拼接数组最大子段和 maxDouble"]
    C --> D{"arr 总和 sum 大于 0?"}
    D -->|"是"| E["累加 (k - 2) * sum 到 maxDouble"]
    D -->|"否"| F["保持 maxDouble"]
    E --> G(["返回结果模 1e9+7"])
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1191 K-Concatenation Maximum Sum.js](./1191%20K-Concatenation%20Maximum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-concatenation-maximum-sum/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kConcatenationMaxSum = function(arr, k) {
  const MOD = 1e9 + 7;
  const arraySum = arr.reduce((sum, num) => sum + num, 0);
  const maxSingle = helper(arr);

  if (k === 1) return maxSingle;

  const doubleArray = [...arr, ...arr];
  const maxDouble = helper(doubleArray);

  if (arraySum > 0) {
    return Number((BigInt(maxDouble) + BigInt(arraySum) * BigInt(k - 2)) % BigInt(MOD));
  }

  return maxDouble;
};

function helper(arr) {
  let maxSoFar = 0;
  let maxEndingHere = 0;

  for (const num of arr) {
    maxEndingHere = Math.max(0, maxEndingHere + num);
    maxSoFar = Math.max(maxSoFar, maxEndingHere);
  }

  return maxSoFar;
}
```

### Go

> 源码：[1191 K-Concatenation Maximum Sum.go](./1191%20K-Concatenation%20Maximum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/k-concatenation-maximum-sum/description/

func kConcatenationMaxSum(arr []int, k int) int {
	var s, mxPre, miPre, mxSub int
	for _, x := range arr {
		s += x
		mxPre = max(mxPre, s)
		miPre = min(miPre, s)
		mxSub = max(mxSub, s-miPre)
	}
	const mod = 1e9 + 7
	ans := mxSub
	if k == 1 {
		return ans % mod
	}
	mxSuf := s - miPre
	ans = max(ans, mxSuf+mxPre)
	if s > 0 {
		ans = max(ans, mxSuf+(k-2)*s+mxPre)
	}
	return ans % mod
}
```

### Rust

> 源码：[1191 K-Concatenation Maximum Sum.rs](./1191%20K-Concatenation%20Maximum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/k-concatenation-maximum-sum/description/

impl Solution {
    pub fn k_concatenation_max_sum(arr: Vec<i32>, k: i32) -> i32 {
        let mut sum = 0;
        let mut min_sum = 0;
        let mut max_sum = 0;
        let mut max_subarray_sum = 0_u32;

        for value in arr {
            sum += value;
            min_sum = min_sum.min(sum);
            max_sum = max_sum.max(sum);
            max_subarray_sum = max_subarray_sum.max((sum - min_sum).cast_unsigned());
        }

        let result = if k == 1 {
            max_subarray_sum
        } else {
            let base_sum = (max_sum - min_sum).cast_unsigned();

            if sum <= 0 {
                max_subarray_sum.max(base_sum.wrapping_add(sum.cast_unsigned()))
            } else {
                ((u64::from(base_sum) + u64::from(sum.cast_unsigned()) * (u64::from(k.cast_unsigned()) - 1))
                    % 1_000_000_007) as _
            }
        };

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1191](https://leetcode.cn/problems/k-concatenation-maximum-sum/description/) · [LeetCode #1191](https://leetcode.com/problems/k-concatenation-maximum-sum/description/)。

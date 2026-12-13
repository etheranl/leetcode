# [891. 子序列宽度之和 (Sum of Subsequence Widths)](https://leetcode.cn/problems/sum-of-subsequence-widths/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-subsequence-widths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-subsequence-widths/description/) | 源码：[JavaScript](./891%20Sum%20of%20Subsequence%20Widths.js) · [Go](./891%20Sum%20of%20Subsequence%20Widths.go) · [Rust](./891%20Sum%20of%20Subsequence%20Widths.rs)

## 题目描述

<p>一个序列的 <strong>宽度</strong> 定义为该序列中最大元素和最小元素的差值。</p>

<p>给你一个整数数组 <code>nums</code> ，返回 <code>nums</code> 的所有非空 <strong>子序列</strong> 的 <strong>宽度之和</strong> 。由于答案可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p><strong>子序列</strong> 定义为从一个数组里删除一些（或者不删除）元素，但不改变剩下元素的顺序得到的数组。例如，<code>[3,6,2,7]</code> 就是数组 <code>[0,3,1,6,2,2,7]</code> 的一个子序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,3]
<strong>输出：</strong>6
<strong>解释：</strong>子序列为 [1], [2], [3], [2,1], [2,3], [1,3], [2,1,3] 。
相应的宽度是 0, 0, 0, 1, 1, 2, 2 。
宽度之和是 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举元素计算贡献

> **思考**
>
> 所有子序列宽度之和。子序列达 $2^n$， $n\le 10^5$，不能枚举。宽度只依赖最大最小值，排序后第 $i$ 个数作为最大（最小）的子序列个数是 $2^i$（ $2^{n-1-i}$）。
>
> 排序后一次扫描，用 $v\cdot 2^i-\textit{nums}[n-1-i]\cdot 2^i$ 累加贡献并滚动幂次，最后取模。

题目求解的是数组 $\textit{nums}$ 中所有子序列中最大值与最小值差值之和，注意到“子序列”，并且涉及到“最大值”与“最小值”，我们考虑先对数组 $\textit{nums}$ 进行排序。

然后我们枚举数组 $\textit{nums}$ 中的每个元素 $\textit{nums}[i]$，该元素左侧的元素个数为 $i$，右侧的元素个数为 $n-i-1$。

如果我们将元素 $\textit{nums}[i]$ 作为子序列的最大值，总共有多少个满足条件的子序列呢？显然，子序列的其他元素应该从左侧的 $i$ 个元素中选取，每个元素有两种选择，即选或不选，因此总共有 $2^i$ 个子序列。同理，如果我们将元素 $\textit{nums}[i]$ 作为子序列的最小值，那么总共有 $2^{n-i-1}$ 个满足条件的子序列。因此 $\textit{nums}[i]$ 对答案的贡献为：

$$
\begin{aligned}
\textit{nums}[i] \times (2^i - 2^{n-i-1})
\end{aligned}
$$

我们将数组 $\textit{nums}$ 中所有元素的贡献累加，即为答案：

$$
\begin{aligned}
\sum_{i=0}^{n-1} \textit{nums}[i] \times (2^i - 2^{n-i-1})
\end{aligned}
$$

我们将上式展开，可以得到：

$$
\begin{aligned}
\textit{nums}[0] \times (2^0 - 2^{n-1}) + \textit{nums}[1] \times (2^1 - 2^{n-2}) + ... + \textit{nums}[n-1] \times (2^{n-1} - 2^0)
\end{aligned}
$$

再将式子中相同的幂次项合并，可以得到：

$$
\begin{aligned}
(\textit{nums}[0] - \textit{nums}[n-1]) \times 2^0 + (\textit{nums}[1] - \textit{nums}[n-2]) \times 2^1 + ... + (\textit{nums}[n-1] - \textit{nums}[0]) \times 2^{n-1}
\end{aligned}
$$

即：

$$
\begin{aligned}
\sum_{i=0}^{n-1} (\textit{nums}[i] - \textit{nums}[n-i-1]) \times 2^i
\end{aligned}
$$

因此我们只需要对数组 $\textit{nums}$ 进行排序，然后计算上述的贡献即可。注意答案的取模操作。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sum widths of all subsequences. There are $2^n$ of them and $n\le 10^5$, so we cannot enumerate. A width depends only on min and max; after sorting, $\textit{nums}[i]$ is the max of $2^i$ subsequences and the min of $2^{n-1-i}$.
>
> One sorted pass accumulates $(v-\textit{nums}[n-1-i])\cdot 2^i$ while rolling the power of two, then reduces modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["升序排序 nums，预计算 2^i % MOD 表"]
    A --> B["遍历下标 i 从 0 到 n - 1"]
    B --> C["以 nums[i] 为最大值的子序列有 2^i 个"]
    C --> D["以 nums[n-1-i] 为最小值的子序列有 2^i 个"]
    D --> E["累加差值贡献 (nums[i] - nums[n-1-i]) × 2^i 取模"]
    E --> Z(["返回所有子序列宽度之和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[891 Sum of Subsequence Widths.js](./891%20Sum%20of%20Subsequence%20Widths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-subsequence-widths/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sumSubseqWidths = function(nums) {
  const MOD = 1e9 + 7;
  const n = nums.length;
  const powers = [1];

  nums.sort((a, b) => a - b);
  for (let i = 1; i < n; i++) {
    powers[i] = (powers[i - 1] * 2) % MOD;
  }

  let result = 0;
  for (let i = 0; i < n; i++) {
    const contribution = (nums[i] * (powers[i] - powers[n - 1 - i] + MOD)) % MOD;
    result = (result + contribution) % MOD;
  }

  return result;
};
```

### Go

> 源码：[891 Sum of Subsequence Widths.go](./891%20Sum%20of%20Subsequence%20Widths.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-subsequence-widths/description/

func sumSubseqWidths(nums []int) (ans int) {
	const mod int = 1e9 + 7
	sort.Ints(nums)
	p, n := 1, len(nums)
	for i, v := range nums {
		ans = (ans + (v-nums[n-i-1])*p + mod) % mod
		p = (p << 1) % mod
	}
	return
}
```

### Rust

> 源码：[891 Sum of Subsequence Widths.rs](./891%20Sum%20of%20Subsequence%20Widths.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-subsequence-widths/description/

// <https://leetcode.com/problems/sum-of-subsequence-widths/discuss/161267/JavaC%2B%2BPython-Sort-and-One-Pass>.

impl Solution {
    pub fn sum_subseq_widths(nums: Vec<i32>) -> i32 {
        const MODULUS: u32 = 1_000_000_007;

        let mut nums = nums;

        nums.sort_unstable();

        let mut result = 0;
        let mut count = 1;

        for (&high, &low) in nums.iter().zip(nums.iter().rev()) {
            let low = low.cast_unsigned();
            let high = high.cast_unsigned();
            let diff = high.checked_sub(low).unwrap_or(high + MODULUS - low);

            result += (u64::from(diff) * u64::from(count) % u64::from(MODULUS)) as u32;

            if result >= MODULUS {
                result -= MODULUS;
            }

            count *= 2;

            if count >= MODULUS {
                count -= MODULUS;
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #891](https://leetcode.cn/problems/sum-of-subsequence-widths/description/) · [LeetCode #891](https://leetcode.com/problems/sum-of-subsequence-widths/description/)。

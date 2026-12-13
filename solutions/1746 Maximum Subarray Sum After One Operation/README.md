# [1746. 经过一次操作后的最大子数组和 (Maximum Subarray Sum After One Operation) 🔒](https://leetcode.cn/problems/maximum-subarray-sum-after-one-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-after-one-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/description/) | 源码：[JavaScript](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.js) · [Go](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.go) · [Rust](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.rs)

## 题目描述

<p>你有一个整数数组 <code>nums</code>。你只能将一个元素 <code>nums[i]</code> 替换为 <code>nums[i] * nums[i]</code>。</p>

<p>返回替换后的最大子数组和。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,-1,-4,-3]
<strong>输出：</strong>17
<strong>解释：</strong>你可以把-4替换为16(-4*(-4))，使nums = [2,-1,<strong>16</strong>,-3]. 现在，最大子数组和为 2 + -1 + 16 = 17.</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-1,1,1,-1,-1,1]
<strong>输出：</strong>4
<strong>解释：</strong>你可以把第一个-1替换为1，使 nums = [1,<strong>1</strong>,1,1,-1,-1,1]. 现在，最大子数组和为 1 + 1 + 1 + 1 = 4.</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 必须将恰好一个元素改成平方，再求最大子段和。枚举替换位置后做 Kadane 是 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 以当前位置结尾时，替换可以尚未发生或已经发生。前者即普通 Kadane；后者来自「此前未替换并在此平方」或「此前已替换并加上当前值」。
>
> 两个滚动变量 $f,g$ 分别维护这两种结尾状态，取全程最大。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾，且没有进行替换的最大子数组和，另外定义 $g[i]$ 表示以 $\textit{nums}[i]$ 结尾，且进行了替换的最大子数组和。那么有如下状态转移方程：

$$
\begin{aligned}
f[i] &= \max(f[i - 1], 0) + \textit{nums}[i] \\
g[i] &= \max(\max(f[i - 1], 0) + \textit{nums}[i] \times \textit{nums}[i], g[i - 1] + \textit{nums}[i])
\end{aligned}
$$

最终答案即为所有 $\max(f[i], g[i])$ 的最大值。

由于 $f[i]$ 只与 $f[i - 1]$ 有关，因此我们可以只用两个变量来维护 $f[i]$ 和 $g[i]$ 的值，从而将空间复杂度降低到 $O(1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Exactly one element must be squared, then we want the maximum subarray sum. Trying each replacement plus Kadane is $O(n^2)$ and fails for $n\le 10^5$.
>
> Ending at the current index, the replacement may still be unused or already used. The former is ordinary Kadane; the latter comes from squaring here after an unused prefix, or from continuing a used prefix.
>
> Two rolling values $f,g$ track those endings; the answer is the global maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化未替换 maxWithout=nums[0]，已替换 maxWith=nums[0]^2"]
    A --> B["从 i = 1 遍历后续元素 x"]
    B --> C["更新 maxWith = max(max(maxWithout, 0) + x^2, maxWith + x)"]
    C --> D["更新 maxWithout = max(maxWithout, 0) + x"]
    D --> E["用 maxWith 更新全局答案 result"]
    E --> B
    B --> Z(["返回最大子数组和 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1746 Maximum Subarray Sum After One Operation.js](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumAfterOperation = function(nums) {
  const n = nums.length;
  let maxWithoutSquare = nums[0];
  let maxWithSquare = nums[0] * nums[0];
  let result = maxWithSquare;

  for (let i = 1; i < n; i++) {
    const currentValue = nums[i];
    const squaredValue = currentValue * currentValue;

    const newMaxWithSquare = Math.max(
      squaredValue,
      maxWithoutSquare + squaredValue,
      maxWithSquare + currentValue
    );

    const newMaxWithoutSquare = Math.max(
      currentValue,
      maxWithoutSquare + currentValue
    );

    maxWithSquare = newMaxWithSquare;
    maxWithoutSquare = newMaxWithoutSquare;
    result = Math.max(result, maxWithSquare);
  }

  return result;
};
```

### Go

> 源码：[1746 Maximum Subarray Sum After One Operation.go](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/description/

func maxSumAfterOperation(nums []int) int {
	var f, g int
	ans := -(1 << 30)
	for _, x := range nums {
		ff := max(f, 0) + x
		gg := max(max(f, 0)+x*x, g+x)
		f, g = ff, gg
		ans = max(ans, max(f, g))
	}
	return ans
}
```

### Rust

> 源码：[1746 Maximum Subarray Sum After One Operation.rs](./1746%20Maximum%20Subarray%20Sum%20After%20One%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/description/

impl Solution {
    #[allow(dead_code)]
    pub fn max_sum_after_operation(nums: Vec<i32>) -> i32 {
        // Here f[i] represents the value of max sub-array that ends with nums[i] with no substitution
        let mut f = 0;
        // g[i] represents the case with exact one substitution
        let mut g = 0;
        let mut ret = 1 << 31;

        // Begin the actual dp process
        for e in &nums {
            // f[i] = MAX(f[i - 1], 0) + nums[i]
            let new_f = std::cmp::max(f, 0) + *e;
            // g[i] = MAX(MAX(f[i - 1], 0) + nums[i] * nums[i], g[i - 1] + nums[i])
            let new_g = std::cmp::max(std::cmp::max(f, 0) + *e * *e, g + *e);
            // Update f[i] & g[i]
            f = new_f;
            g = new_g;
            // Since we start at 0, update answer after updating f[i] & g[i]
            ret = std::cmp::max(ret, g);
        }

        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1746](https://leetcode.cn/problems/maximum-subarray-sum-after-one-operation/description/) · [LeetCode #1746](https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/description/)。

# [396. 旋转函数 (Rotate Function)](https://leetcode.cn/problems/rotate-function/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/rotate-function/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotate-function/description/) | 源码：[JavaScript](./396%20Rotate%20Function.js) · [Go](./396%20Rotate%20Function.go) · [Rust](./396%20Rotate%20Function.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>假设&nbsp;<code>arr<sub>k</sub></code>&nbsp;是数组&nbsp;<code>nums</code>&nbsp;顺时针旋转 <code>k</code> 个位置后的数组，我们定义&nbsp;<code>nums</code>&nbsp;的 <strong>旋转函数</strong>&nbsp;&nbsp;<code>F</code>&nbsp;为：</p>

<ul>
	<li><code>F(k) = 0 * arr<sub>k</sub>[0] + 1 * arr<sub>k</sub>[1] + ... + (n - 1) * arr<sub>k</sub>[n - 1]</code></li>
</ul>

<p>返回&nbsp;<em><code>F(0), F(1), ..., F(n-1)</code>中的最大值&nbsp;</em>。</p>

<p>生成的测试用例让答案符合&nbsp;<strong>32 位</strong> 整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,3,2,6]
<strong>输出:</strong> 26
<strong>解释:</strong>
F(0) = (0 * 4) + (1 * 3) + (2 * 2) + (3 * 6) = 0 + 3 + 4 + 18 = 25
F(1) = (0 * 6) + (1 * 4) + (2 * 3) + (3 * 2) = 0 + 4 + 6 + 6 = 16
F(2) = (0 * 2) + (1 * 6) + (2 * 4) + (3 * 3) = 0 + 6 + 8 + 9 = 23
F(3) = (0 * 3) + (1 * 2) + (2 * 6) + (3 * 4) = 0 + 2 + 12 + 12 = 26
所以 F(0), F(1), F(2), F(3) 中的最大值是 F(3) = 26 。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [100]
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $F(k)=\sum i\cdot \textit{nums}[(i+k)\bmod n]$，求最大 $F$。每次旋转后重算为 $O(n^2)$。相邻 $F$ 有线性关系。
>
> $F(k+1)=F(k)+\sum \textit{nums}-n\cdot \textit{nums}[n-1-k]$。先算 $F(0)$，再滚 $n-1$ 次取最大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $F(k)=\sum i\cdot \textit{nums}[(i+k)\bmod n]$; maximize $F$. Recomputing each rotation is $O(n^2)$. Consecutive $F$ values differ by a closed form.
>
> $F(k+1)=F(k)+\sum \textit{nums}-n\cdot \textit{nums}[n-1-k]$. Compute $F(0)$, then roll $n-1$ times and keep the max.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 n 的整数数组 nums"]) --> A["计算数组元素总和 sum 与初始值 F(0)"]
    A --> B["初始化最大值 best = F(0)"]
    B --> C["从 k = 1 迭代至 n - 1"]
    C --> D["递推更新 f += sum - n * nums[n - k]"]
    D --> E["用 max(best, f) 更新最大值"]
    E --> C
    C --> Z(["返回最大旋转函数值 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[396 Rotate Function.js](./396%20Rotate%20Function.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotate-function/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxRotateFunction = function (nums) {
  const n = nums.length;
  let sum = 0, f = 0;
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    f += i * nums[i];
  }
  let best = f;
  for (let k = 1; k < n; k++) {
    f += sum - n * nums[n - k];
    best = Math.max(best, f);
  }
  return best;
};
```

### Go

> 源码：[396 Rotate Function.go](./396%20Rotate%20Function.go)

```go
// @desc see:https://leetcode.com/problems/rotate-function/description/

func maxRotateFunction(nums []int) int {
	f, s, n := 0, 0, len(nums)
	for i, v := range nums {
		f += i * v
		s += v
	}
	ans := f
	for i := 1; i < n; i++ {
		f = f + s - n*nums[n-i]
		ans = max(ans, f)
	}
	return ans
}
```

### Rust

> 源码：[396 Rotate Function.rs](./396%20Rotate%20Function.rs)

```rust
// @desc see:https://leetcode.com/problems/rotate-function/description/

impl Solution {
    pub fn max_rotate_function(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let sum: i64 = nums.iter().map(|&v| v as i64).sum();
        let mut pre: i64 = nums
            .iter()
            .enumerate()
            .map(|(i, &v)| i as i64 * v as i64)
            .sum();
        (0..n)
            .map(|i| {
                let res = pre;
                pre = pre - (sum - nums[i] as i64) + nums[i] as i64 * (n as i64 - 1);
                res
            })
            .max()
            .unwrap_or(0) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #396](https://leetcode.cn/problems/rotate-function/description/) · [LeetCode #396](https://leetcode.com/problems/rotate-function/description/)。

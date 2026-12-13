# [4010. 数对的最大强度 (Maximize Pair Strength Using GCD)](https://leetcode.cn/problems/maximize-pair-strength-using-gcd/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-pair-strength-using-gcd/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-pair-strength-using-gcd/description/) | 源码：[JavaScript](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.js) · [Go](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.go) · [Rust](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>选择&nbsp;<strong>恰好一对&nbsp;</strong>不同下标 <code>i</code> 和 <code>j</code>。该数对的&nbsp;<strong>强度&nbsp;</strong>定义为：</p>

<p><code>(nums[i] * nums[j]) / gcd(nums[i], nums[j])<sup>2</sup></code></p>

<p>返回所有可能数对中的<strong>&nbsp;最大&nbsp;</strong>强度。</p>

<p><code>gcd(a, b)</code> 表示 <code>a</code> 和 <code>b</code> 的<strong>&nbsp;最大公约数&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>i = 1</code> 和 <code>j = 2</code>，得到强度：</p>

<p><code>(3 * 5) / gcd(3, 5)<sup>2</sup> = 15 / 1 = 15</code>，这是所有数对中的最大值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,6,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>i = 1</code> 和 <code>j = 2</code>，得到强度：</p>

<p><code>(6 * 8) / gcd(6, 8)<sup>2</sup> = 48 / 4 = 12</code>，这是所有数对中的最大值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>i = 0</code> 和 <code>j = 1</code>，得到强度：</p>

<p><code>(3 * 3) / gcd(3, 3)<sup>2</sup> = 9 / 9 = 1</code>，这是唯一数对的强度。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 一对的强度只依赖两数及其 $\gcd$， $n\le 2000$，全部无序对只有约 $2\times 10^6$ 个。
>
> 直接枚举 $i<j$，用辗转相除计算 $\frac{\textit{nums}[i]\cdot\textit{nums}[j]}{\gcd^2}$ 并取最大即可。
>
> $O(n^2 \log M)$ 已符合限制，不必再按公因数对数组分组。

我们直接枚举所有的数对 $(i, j)$，其中 $i < j$，计算每个数对的强度 $\frac{\textit{nums}[i] \times \textit{nums}[j]}{\gcd(\textit{nums}[i], \textit{nums}[j])^2}$，取最大值即可。

其中，最大公约数 $\gcd$ 可以使用辗转相除法求得。

时间复杂度 $O(n^2 \log M)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组元素的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Pair strength depends only on the two values and their $\gcd$. For $n\le 2000$ there are about $2\times 10^6$ unordered pairs.
>
> We enumerate $i<j$, compute $\frac{\textit{nums}[i]\cdot\textit{nums}[j]}{\gcd^2}$ by Euclidean algorithm, and keep the maximum.
>
> $O(n^2 \log M)$ already fits the limits, so grouping the array by common divisors is unnecessary.

We directly enumerate all pairs $(i, j)$ where $i < j$, calculate the strength of each pair $\frac{\textit{nums}[i] \times \textit{nums}[j]}{\gcd(\textit{nums}[i], \textit{nums}[j])^2}$, and take the maximum.

The greatest common divisor $\gcd$ can be computed using the Euclidean algorithm.

The time complexity is $O(n^2 \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$ and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化最大强度 ans=0"]
    A --> B["双重循环枚举无序下标对 i 小于 j"]
    B --> C["求最大公约数 g = gcd(nums[i], nums[j])"]
    C --> D["计算强度 nums[i] * nums[j] / (g * g)"]
    D --> E["用当前强度更新最大值 ans"]
    E --> F{"是否遍历完所有数对?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大数对强度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4010 Maximize Pair Strength Using GCD.js](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-pair-strength-using-gcd/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxPairStrength(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        for(let j = i + 1; j < n; j++){
            const g = gcd(nums[i], nums[j]);
            const x = Math.floor(nums[i] * nums[j] / (g * g));
            ans = Math.max(ans, x);
        }
    }
    return ans;
}
function gcd(a, b) {
    while(b !== 0){
        const t = a % b;
        a = b;
        b = t;
    }
    return a;
}
```

### Go

> 源码：[4010 Maximize Pair Strength Using GCD.go](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.go)

```go
// @desc see:https://leetcode.com/problems/maximize-pair-strength-using-gcd/description/

func maxPairStrength(nums []int) int64 {
	n := len(nums)
	var ans int64 = 0

	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			g := gcd(int64(nums[i]), int64(nums[j]))
			x := int64(nums[i]) * int64(nums[j]) / (g * g)
			ans = max(ans, x)
		}
	}

	return ans
}

func gcd(a, b int64) int64 {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
```

### Rust

> 源码：[4010 Maximize Pair Strength Using GCD.rs](./4010%20Maximize%20Pair%20Strength%20Using%20GCD.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-pair-strength-using-gcd/description/

use std::num::NonZero;

impl Solution {
    fn gcd(mut x: NonZero<u32>, mut y: u32) -> NonZero<u32> {
        while let Some(z) = NonZero::new(y % x) {
            (y, x) = (x.get(), z);
        }

        x
    }

    pub fn max_pair_strength(nums: Vec<i32>) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable();
        nums.dedup();

        let max = u64::from(*nums.last().unwrap());
        let mut result = 1;

        for i in (0..nums.len()).rev() {
            let mut iter = nums[i..].iter().copied();
            let left = iter.next().and_then(NonZero::new).unwrap();

            if u64::from(left.get()) * max > result {
                for right in iter {
                    let gcd = Self::gcd(left, right);

                    result = result.max(u64::from(left.get() / gcd) * u64::from(right / gcd));
                }
            } else {
                break;
            }
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4010](https://leetcode.cn/problems/maximize-pair-strength-using-gcd/description/) · [LeetCode #4010](https://leetcode.com/problems/maximize-pair-strength-using-gcd/description/)。

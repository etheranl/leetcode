# [3334. 数组的最大因子得分 (Find the Maximum Factor Score of Array)](https://leetcode.cn/problems/find-the-maximum-factor-score-of-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-factor-score-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/) | 源码：[JavaScript](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.js) · [Go](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.go) · [Rust](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><strong>因子得分 </strong>定义为数组所有元素的最小公倍数（LCM）与最大公约数（GCD）的<strong> 乘积</strong>。</p>

<p>在 <strong>最多</strong> 移除一个元素的情况下，返回 <code>nums</code> 的<strong> 最大因子得分</strong>。</p>

<p><strong>注意</strong>，单个数字的 <span data-keyword="lcm-function">LCM</span> 和 <span data-keyword="gcd-function">GCD</span> 都是其本身，而<strong> </strong><strong>空数组</strong> 的因子得分为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,8,16]</span></p>

<p><strong>输出：</strong> <span class="example-io">64</span></p>

<p><strong>解释：</strong></p>

<p>移除数字 2 后，剩余元素的 GCD 为 4，LCM 为 16，因此最大因子得分为 <code>4 * 16 = 64</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">60</span></p>

<p><strong>解释：</strong></p>

<p>无需移除任何元素即可获得最大因子得分 60。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3]</span></p>

<p><strong>输出：</strong> 9</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 因子得分为全数组（或删去一个元素后）的 $\gcd$ 与 $\textit{lcm}$ 之积。 $n \le 100$，枚举删除位置时若每次重算 $\gcd/\textit{lcm}$，常数偏大但可接受；用前后缀可做到每次 $O(1)$ 合并。
>
> 预处理后缀 $\gcd$、后缀 $\textit{lcm}$，再从左扫过前缀，删除 $i$ 时合并 $\textit{pre}$ 与 $\textit{suf}[i+1]$。
>
> 同时比较「一个都不删」的 $\textit{suf}[0]$，取最大乘积。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The score is $\gcd \times \textit{lcm}$ of the whole array or of the array after deleting one element. With $n \le 100$ we could recompute each deletion, but prefix/suffix aggregates answer each candidate in $O(1)$.
>
> Build suffix $\gcd$ and $\textit{lcm}$, then scan a prefix: deleting $i$ merges $\textit{pre}$ with $\textit{suf}[i+1]$.
>
> We also compare the no-deletion score $\textit{suf}[0]$ and keep the largest product.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["逆序预处理后缀数组 sufGcd 与 sufLcm"]
    A --> B["初始化最大得分 ans = sufGcd[0] * sufLcm[0]（不删元素）"]
    B --> C["从左到右维护前缀 preGcd 与 preLcm，枚举删除下标 i"]
    C --> D["合并前后缀求删去 i 后的得分：gcd(pre, suf[i+1]) * lcm(pre, suf[i+1])"]
    D --> E["更新 ans 并用 nums[i] 迭代 preGcd, preLcm"]
    E --> C
    C --> Z(["返回最大因子得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3334 Find the Maximum Factor Score of Array.js](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxScore(nums) {
    const n = nums.length;
    const sufGcd = Array(n + 1).fill(0);
    const sufLcm = Array(n + 1).fill(1);
    for(let i = n - 1; i >= 0; i--){
        sufGcd[i] = gcd(sufGcd[i + 1], nums[i]);
        sufLcm[i] = lcm(sufLcm[i + 1], nums[i]);
    }
    let ans = sufGcd[0] * sufLcm[0];
    let preGcd = 0, preLcm = 1;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, gcd(preGcd, sufGcd[i + 1]) * lcm(preLcm, sufLcm[i + 1]));
        preGcd = gcd(preGcd, nums[i]);
        preLcm = lcm(preLcm, nums[i]);
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
function lcm(a, b) {
    return a / gcd(a, b) * b;
}
```

### Go

> 源码：[3334 Find the Maximum Factor Score of Array.go](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/

func maxScore(nums []int) int64 {
	n := len(nums)
	sufGcd := make([]int64, n+1)
	sufLcm := make([]int64, n+1)
	sufLcm[n] = 1
	for i := n - 1; i >= 0; i-- {
		sufGcd[i] = gcd(sufGcd[i+1], int64(nums[i]))
		sufLcm[i] = lcm(sufLcm[i+1], int64(nums[i]))
	}

	ans := sufGcd[0] * sufLcm[0]
	preGcd, preLcm := int64(0), int64(1)
	for i := 0; i < n; i++ {
		ans = max(ans, gcd(preGcd, sufGcd[i+1])*lcm(preLcm, sufLcm[i+1]))
		preGcd = gcd(preGcd, int64(nums[i]))
		preLcm = lcm(preLcm, int64(nums[i]))
	}
	return ans
}

func gcd(a, b int64) int64 {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}

func lcm(a, b int64) int64 {
	return a / gcd(a, b) * b
}
```

### Rust

> 源码：[3334 Find the Maximum Factor Score of Array.rs](./3334%20Find%20the%20Maximum%20Factor%20Score%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    fn lcm(mut x: u64, mut y: u64) -> u64 {
        let product = x * y;

        while y != 0 {
            (x, y) = (y, x % y);
        }

        product / x
    }

    pub fn max_score(nums: Vec<i32>) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut gcd = 0;
        let mut lcm = 1;

        let right = nums
            .iter()
            .rev()
            .map(|&num| {
                let result = (gcd, lcm);

                gcd = Self::gcd(num, gcd);
                lcm = Self::lcm(u64::from(num), lcm);

                result
            })
            .collect::<Vec<_>>();

        let mut result = u64::from(gcd) * lcm;
        let mut gcd = 0;
        let mut lcm = 1;

        for (&num, &(right_gcd, right_lcm)) in nums.iter().zip(right.iter().rev()) {
            result = result.max(u64::from(Self::gcd(right_gcd, gcd)) * Self::lcm(right_lcm, lcm));

            gcd = Self::gcd(num, gcd);
            lcm = Self::lcm(u64::from(num), lcm);
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3334](https://leetcode.cn/problems/find-the-maximum-factor-score-of-array/description/) · [LeetCode #3334](https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/)。

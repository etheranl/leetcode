# [3411. 最长乘积等价子数组 (Maximum Subarray With Equal Products)](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-with-equal-products/description/) | 源码：[JavaScript](./3411%20Maximum%20Subarray%20With%20Equal%20Products.js) · [Go](./3411%20Maximum%20Subarray%20With%20Equal%20Products.go) · [Rust](./3411%20Maximum%20Subarray%20With%20Equal%20Products.rs)

## 题目描述

<p>给你一个由&nbsp;<strong>正整数&nbsp;</strong>组成的数组 <code>nums</code>。</p>

<p>如果一个数组 <code>arr</code> 满足 <code>prod(arr) == lcm(arr) * gcd(arr)</code>，则称其为&nbsp;<strong>乘积等价数组&nbsp;</strong>，其中：</p>

<ul>
	<li><code>prod(arr)</code> 表示 <code>arr</code> 中所有元素的乘积。</li>
	<li><code>gcd(arr)</code> 表示 <code>arr</code> 中所有元素的最大公因数 (<span data-keyword="gcd-function">GCD</span>)。</li>
	<li><code>lcm(arr)</code> 表示 <code>arr</code> 中所有元素的最小公倍数 (<span data-keyword="lcm-function">LCM</span>)。</li>
</ul>

<p>返回数组 <code>nums</code> 的&nbsp;<strong>最长</strong> <strong>乘积等价 <span data-keyword="subarray-nonempty">子数组</span>&nbsp;</strong>的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong>&nbsp;</p>

<p>最长的乘积等价子数组是 <code>[1, 2, 1, 1, 1]</code>，其中&nbsp;<code>prod([1, 2, 1, 1, 1]) = 2</code>，&nbsp;<code>gcd([1, 2, 1, 1, 1]) = 1</code>，以及&nbsp;<code>lcm([1, 2, 1, 1, 1]) = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong>&nbsp;</p>

<p>最长的乘积等价子数组是 <code>[3, 4, 5]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,1,4,5,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 乘积等于最大公约数与最小公倍数之积，是对子数组的一个代数条件。 $n\le 100$ 且元素 $\le 10$，枚举全体子数组并维护乘积、GCD、LCM 即可。
>
> 乘积增长很快，超过「全体 LCM 再乘最大值」这一上界后，再向右延伸不可能再满足等式，应当截断。
>
> 因此固定左端 $i$，向右累乘并更新 $g$、 $l$，当 $p=g\cdot l$ 时用长度更新答案；当 $p$ 过大时跳出内层循环。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The product equaling $\gcd\cdot\textit{lcm}$ is an algebraic test on a subarray. With $n\le 100$ and values $\le 10$, we can enumerate every subarray while maintaining product, GCD, and LCM.
>
> The product grows quickly. Once it exceeds $\textit{lcm}(\textit{nums})\cdot\max(\textit{nums})$, a longer suffix cannot satisfy the identity, so the inner loop should stop.
>
> We fix the left end $i$, extend rightward updating $p$, $g$, and $l$, record the length when $p=g\cdot l$, and break when $p$ is already too large.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["计算全数组最大值与 LCM 之积得上界 maxP"]
    A --> B["外层枚举子数组左端 i"]
    B --> C["向右扩展 j，维护乘积 p、最大公约数 g 与 l"]
    C --> D{"乘积 p 超过上界 maxP?"}
    D -->|"是"| B
    D -->|"否"| E{"p 是否等于 g × l?"}
    E -->|"是"| F["更新最大子数组长度 ans"]
    E -->|"否"| C
    F --> Z(["返回最长乘积等价子数组长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3411 Maximum Subarray With Equal Products.js](./3411%20Maximum%20Subarray%20With%20Equal%20Products.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-with-equal-products/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxLength = function (nums) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const lcm = (a, b) => (a / gcd(a, b)) * b;
    let mx = 0,
        ml = 1;
    for (const x of nums) {
        mx = Math.max(mx, x);
        ml = lcm(ml, x);
    }
    const maxP = ml * mx;
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        let p = 1,
            g = 0,
            l = 1;
        for (let j = i; j < n; ++j) {
            p *= nums[j];
            g = gcd(g, nums[j]);
            l = lcm(l, nums[j]);
            if (p === g * l) {
                ans = Math.max(ans, j - i + 1);
            }
            if (p > maxP) {
                break;
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[3411 Maximum Subarray With Equal Products.go](./3411%20Maximum%20Subarray%20With%20Equal%20Products.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-with-equal-products/description/

func maxLength(nums []int) int {
	mx, ml := 0, 1
	for _, x := range nums {
		mx = max(mx, x)
		ml = lcm(ml, x)
	}
	maxP := ml * mx
	n := len(nums)
	ans := 0
	for i := 0; i < n; i++ {
		p, g, l := 1, 0, 1
		for j := i; j < n; j++ {
			p *= nums[j]
			g = gcd(g, nums[j])
			l = lcm(l, nums[j])
			if p == g*l {
				ans = max(ans, j-i+1)
			}
			if p > maxP {
				break
			}
		}
	}
	return ans
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func lcm(a, b int) int {
	return a / gcd(a, b) * b
}
```

### Rust

> 源码：[3411 Maximum Subarray With Equal Products.rs](./3411%20Maximum%20Subarray%20With%20Equal%20Products.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-with-equal-products/description/

#[expect(clippy::struct_field_names, reason = "by design")]
#[derive(Default)]
struct Counter {
    factor_2: u32,
    factor_3: u32,
    factor_5: u32,
    factor_7: u32,
}

impl Counter {
    fn offset_count<const N: u32>(&mut self, value: u32) {
        if value.is_multiple_of(2) {
            self.factor_2 = self.factor_2.wrapping_add(N);
        }

        if value.is_multiple_of(3) {
            self.factor_3 = self.factor_3.wrapping_add(N);
        }

        if value.is_multiple_of(5) {
            self.factor_5 = self.factor_5.wrapping_add(N);
        }

        if value.is_multiple_of(7) {
            self.factor_7 = self.factor_7.wrapping_add(N);
        }
    }
}

impl Solution {
    pub fn max_length(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut counter = Counter::default();
        let mut start = 0;

        for &num in &nums {
            counter.offset_count::<1>(num);

            if counter.factor_2 > 1 || counter.factor_3 > 1 || counter.factor_5 > 1 || counter.factor_7 > 1 {
                counter.offset_count::<{ u32::MAX }>(nums[start]);
                start += 1;
            }
        }

        (nums.len() - start).max(2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3411](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/) · [LeetCode #3411](https://leetcode.com/problems/maximum-subarray-with-equal-products/description/)。

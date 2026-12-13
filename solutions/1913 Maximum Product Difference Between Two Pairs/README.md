# [1913. 两个数对之间的最大乘积差 (Maximum Product Difference Between Two Pairs)](https://leetcode.cn/problems/maximum-product-difference-between-two-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-difference-between-two-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/) | 源码：[JavaScript](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.js) · [Go](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.go) · [Rust](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.rs)

## 题目描述

<p>两个数对 <code>(a, b)</code> 和 <code>(c, d)</code> 之间的 <strong>乘积差</strong> 定义为 <code>(a * b) - (c * d)</code> 。</p>

<ul>
	<li>例如，<code>(5, 6)</code> 和 <code>(2, 7)</code> 之间的乘积差是 <code>(5 * 6) - (2 * 7) = 16</code> 。</li>
</ul>

<p>给你一个整数数组 <code>nums</code> ，选出四个 <strong>不同的</strong> 下标 <code>w</code>、<code>x</code>、<code>y</code> 和 <code>z</code> ，使数对 <code>(nums[w], nums[x])</code> 和 <code>(nums[y], nums[z])</code> 之间的 <strong>乘积差</strong> 取到 <strong>最大值</strong> 。</p>

<p>返回以这种方式取得的乘积差中的 <strong>最大值</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [5,6,2,7,4]
<strong>输出：</strong>34
<strong>解释：</strong>可以选出下标为 1 和 3 的元素构成第一个数对 (6, 7) 以及下标 2 和 4 构成第二个数对 (2, 4)
乘积差是 (6 * 7) - (2 * 4) = 34
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [4,2,5,9,7,4,8]
<strong>输出：</strong>64
<strong>解释：</strong>可以选出下标为 3 和 6 的元素构成第一个数对 (9, 8) 以及下标 1 和 5 构成第二个数对 (2, 4)
乘积差是 (9 * 8) - (2 * 4) = 64
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 四元组枚举为 $O(n^4)$。差值 $(a\cdot b)-(c\cdot d)$ 要最大，应使乘积尽可能大的一对与尽可能小的一对。
>
> 排序后最大两数之积减最小两数之积即所求，下标自然互不相同。 $n$ 不大，排序即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Enumerating four indices is $O(n^4)$. Maximizing $ab-cd$ means taking the largest product minus the smallest product.
>
> After sorting, that is the product of the two largest minus the product of the two smallest, which uses four distinct indices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["对数组 nums 升序排序"]
    A --> B["取最大两数 nums[n-1] 与 nums[n-2]"]
    B --> C["取最小两数 nums[0] 与 nums[1]"]
    C --> D["计算乘积差 nums[n-1]×nums[n-2] - nums[0]×nums[1]"]
    D --> Z(["返回最大乘积差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1913 Maximum Product Difference Between Two Pairs.js](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProductDifference = function (nums) {
    nums.sort((a, b) => a - b);
    let n = nums.length;
    let ans = nums[n - 1] * nums[n - 2] - nums[0] * nums[1];
    return ans;
};
```

### Go

> 源码：[1913 Maximum Product Difference Between Two Pairs.go](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/

func maxProductDifference(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	return nums[n-1]*nums[n-2] - nums[0]*nums[1]
}
```

### Rust

> 源码：[1913 Maximum Product Difference Between Two Pairs.rs](./1913%20Maximum%20Product%20Difference%20Between%20Two%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/

use std::cmp::Ordering;

impl Solution {
    pub fn max_product_difference(nums: Vec<i32>) -> i32 {
        let (head, tail) = nums.split_at(4);
        let mut head = <[_; 4]>::try_from(head).ok().unwrap();

        head.sort_unstable();

        let [mut min_1, mut min_2, mut max_1, mut max_2] = head;

        for &num in tail {
            match num.cmp(&max_1) {
                Ordering::Less => {
                    if num < min_2 {
                        if num < min_1 {
                            min_2 = min_1;
                            min_1 = num;
                        } else {
                            min_2 = num;
                        }
                    }
                }
                Ordering::Equal => {}
                Ordering::Greater => {
                    if num > max_2 {
                        max_1 = max_2;
                        max_2 = num;
                    } else {
                        max_1 = num;
                    }
                }
            }
        }

        (max_1 * max_2) - (min_1 * min_2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1913](https://leetcode.cn/problems/maximum-product-difference-between-two-pairs/description/) · [LeetCode #1913](https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/)。

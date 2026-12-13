# [1464. 数组中两元素的最大乘积 (Maximum Product of Two Elements in an Array)](https://leetcode.cn/problems/maximum-product-of-two-elements-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-two-elements-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/description/) | 源码：[JavaScript](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.js) · [Go](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.go) · [Rust](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>请你选择数组的两个 <strong>不同</strong> 下标 <code>i</code> 和 <code>j</code><em>，</em></p>

<p>返回&nbsp;<code>(nums[i] - 1) * (nums[j] - 1)</code> 的 <strong>最大值</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,2]
<strong>输出：</strong>12 
<strong>解释：</strong>如果选择下标 i=1 和 j=2（下标从 0 开始），则可以获得最大值，(nums[1]-1)*(nums[2]-1) = (4-1)*(5-1) = 3*4 = 12 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,4,5]
<strong>输出：</strong>16
<strong>解释：</strong>选择下标 i=1 和 j=3（下标从 0 开始），则可以获得最大值 (5-1)*(5-1) = 16 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,7]
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^3</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n\le 500$，枚举所有无序对计算 $(a-1)(b-1)$ 的最大值即可。

双重循环，枚举所有的下标对，求出 $(\textit{nums}[i]-1) \times (\textit{nums}[j]-1)$ 的最大值。其中 $i \neq j$。

时间复杂度 $O(n^2)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 500$. Enumerate every unordered pair and keep the maximum of $(a-1)(b-1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["第一轮扫描找出最大值并交换至 nums[0]"]
    A --> B["第二轮扫描剩余元素找出次大值并交换至 nums[1]"]
    B --> C["计算 (nums[0] - 1) × (nums[1] - 1)"]
    C --> Z(["返回两元素的最大减一乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1464 Maximum Product of Two Elements in an Array.js](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxProduct(nums) {
    const n = nums.length;
    for(let i = 0; i < 2; i++){
        let maxIdx = i;
        for(let j = i + 1; j < n; j++){
            if (nums[j] > nums[maxIdx]) {
                maxIdx = j;
            }
        }
        [nums[i], nums[maxIdx]] = [
            nums[maxIdx],
            nums[i]
        ];
    }
    return (nums[0] - 1) * (nums[1] - 1);
}
```

### Go

> 源码：[1464 Maximum Product of Two Elements in an Array.go](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/description/

func maxProduct(nums []int) int {
	ans := 0
	for i, a := range nums {
		for _, b := range nums[i+1:] {
			t := (a - 1) * (b - 1)
			if ans < t {
				ans = t
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1464 Maximum Product of Two Elements in an Array.rs](./1464%20Maximum%20Product%20of%20Two%20Elements%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/description/

impl Solution {
    pub fn max_product(nums: Vec<i32>) -> i32 {
        let mut max = 0;
        let mut submax = 0;
        for &num in nums.iter() {
            if num > max {
                submax = max;
                max = num;
            } else if num > submax {
                submax = num;
            }
        }
        (max - 1) * (submax - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1464](https://leetcode.cn/problems/maximum-product-of-two-elements-in-an-array/description/) · [LeetCode #1464](https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/description/)。

# [1726. 同积元组 (Tuple with Same Product)](https://leetcode.cn/problems/tuple-with-same-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/tuple-with-same-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tuple-with-same-product/description/) | 源码：[JavaScript](./1726%20Tuple%20with%20Same%20Product.js) · [Go](./1726%20Tuple%20with%20Same%20Product.go) · [Rust](./1726%20Tuple%20with%20Same%20Product.rs)

## 题目描述

<p>给你一个由 <strong>不同</strong> 正整数组成的数组 <code>nums</code> ，请你返回满足&nbsp;<code>a * b = c * d</code> 的元组<em> </em><code>(a, b, c, d)</code><em> </em>的数量。其中 <code>a</code>、<code>b</code>、<code>c</code> 和 <code>d</code> 都是 <code>nums</code> 中的元素，且 <code>a != b != c != d</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,4,6]
<strong>输出：</strong>8
<strong>解释：</strong>存在 8 个满足题意的元组：
(2,6,3,4) , (2,6,4,3) , (6,2,3,4) , (6,2,4,3)
(3,4,2,6) , (4,3,2,6) , (3,4,6,2) , (4,3,6,2)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4,5,10]
<strong>输出：</strong>16
<strong>解释：</strong>存在 16 个满足题意的元组：
(1,10,2,5) , (1,10,5,2) , (10,1,2,5) , (10,1,5,2)
(2,5,1,10) , (2,5,10,1) , (5,2,1,10) , (5,2,10,1)
(2,10,4,5) , (2,10,5,4) , (10,2,4,5) , (10,2,5,4)
(4,5,2,10) , (4,5,10,2) , (5,4,2,10) , (5,4,10,2)
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 中的所有元素 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：组合数 + 哈希表

> **思考**
>
> 满足 $a\cdot b=c\cdot d$ 的互异四元组，每个乘积若对应 $v$ 对，则可组成 $\binom{v}{2}$ 组，每组对应 $8$ 个有序元组。 $n\le 1000$，枚举所有无序对可行。
>
> 用哈希表统计每个乘积出现的对数，再把 $v(v-1)/2$ 左移三位累加。

假设存在 $n$ 组数，对于其中任意两组数 $a, b$ 和 $c, d$，均满足 $a \times b = c \times d$ 的条件，则这样的组合一共有 $C_n^2 = \frac{n \times (n-1)}{2}$ 个。

根据题意每一组满足上述条件的组合可以构成 $8$ 个满足题意的元组，故将各个相同乘积的组合数乘以 $8$ 相加（等价于：左移 $3$ 位）即可得到结果。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Combination + Hash Table

> **Thinking**
>
> Distinct tuples with $a\cdot b=c\cdot d$: if a product arises from $v$ pairs, they form $\binom{v}{2}$ pair-of-pairs, each giving $8$ ordered tuples. $n\le 1000$ allows enumerating all unordered pairs.
>
> Count pairs per product in a hash map and add $v(v-1)/2$ shifted left by three.

Assuming there are $n$ pairs of numbers, for any two pairs of numbers $a, b$ and $c, d$ that satisfy the condition $a \times b = c \times d$, there are a total of $C_n^2 = \frac{n \times (n-1)}{2}$ such combinations.

According to the problem description, each combination that satisfies the above condition can form $8$ tuples that satisfy the problem requirements. Therefore, we can multiply the number of combinations with the same product by $8$ (equivalent to left shifting by $3$ bits) and add them up to get the result.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异数组 nums"]) --> A["初始化乘积计数表 cnt"]
    A --> B["二重循环枚举所有无序下标对 (i, j)"]
    B --> C["计算乘积 x = nums[i] * nums[j] 并累加 cnt[x]"]
    C --> B
    B --> D["遍历 cnt 中各乘积的对数 v"]
    D --> E["累加组合数 v * (v - 1) / 2 到 ans"]
    E --> D
    D --> Z(["每组对应 8 个排列，返回 ans * 8"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1726 Tuple with Same Product.js](./1726%20Tuple%20with%20Same%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tuple-with-same-product/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function tupleSameProduct(nums) {
    const cnt = new Map();
    for(let i = 1; i < nums.length; ++i){
        for(let j = 0; j < i; ++j){
            const x = nums[i] * nums[j];
            cnt.set(x, (cnt.get(x) ?? 0) + 1);
        }
    }
    let ans = 0;
    for (const [_, v] of cnt){
        ans += v * (v - 1) / 2;
    }
    return ans << 3;
}
```

### Go

> 源码：[1726 Tuple with Same Product.go](./1726%20Tuple%20with%20Same%20Product.go)

```go
// @desc see:https://leetcode.com/problems/tuple-with-same-product/description/

func tupleSameProduct(nums []int) int {
	cnt := map[int]int{}
	for i := 1; i < len(nums); i++ {
		for j := 0; j < i; j++ {
			x := nums[i] * nums[j]
			cnt[x]++
		}
	}
	ans := 0
	for _, v := range cnt {
		ans += v * (v - 1) / 2
	}
	return ans << 3
}
```

### Rust

> 源码：[1726 Tuple with Same Product.rs](./1726%20Tuple%20with%20Same%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/tuple-with-same-product/description/

use std::collections::HashMap;

impl Solution {
    pub fn tuple_same_product(nums: Vec<i32>) -> i32 {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut ans = 0;

        for i in 1..nums.len() {
            for j in 0..i {
                let x = nums[i] * nums[j];
                *cnt.entry(x).or_insert(0) += 1;
            }
        }

        for v in cnt.values() {
            ans += (v * (v - 1)) / 2;
        }

        ans << 3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1726](https://leetcode.cn/problems/tuple-with-same-product/description/) · [LeetCode #1726](https://leetcode.com/problems/tuple-with-same-product/description/)。

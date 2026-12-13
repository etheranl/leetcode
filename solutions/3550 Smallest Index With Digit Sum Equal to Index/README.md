# [3550. 数位和等于下标的最小下标 (Smallest Index With Digit Sum Equal to Index)](https://leetcode.cn/problems/smallest-index-with-digit-sum-equal-to-index/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-index-with-digit-sum-equal-to-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/description/) | 源码：[JavaScript](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.js) · [Go](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.go) · [Rust](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>返回满足 <code>nums[i]</code>&nbsp;的数位和（每一位数字相加求和）等于 <code>i</code>&nbsp;的 <strong>最小</strong>&nbsp;下标&nbsp;<code>i</code> 。</p>

<p>如果不存在满足要求的下标，返回&nbsp;<code>-1</code> 。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,2]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>nums[2] = 2</code>，其数位和等于&nbsp;2 ，与其下标&nbsp;<code>i = 2</code>&nbsp;相等。因此，输出为&nbsp;2 。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,10,11]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>nums[1] = 10</code>，其数位和等于&nbsp;<code>1 + 0 = 1</code>，与其下标 <code>i = 1</code>&nbsp;相等。</li>
	<li><code>nums[2] = 11</code>，其数位和等于是 <code>1 + 1 = 2</code>，与其下标&nbsp;<code>i = 2</code>&nbsp;相等。</li>
	<li>由于下标 1 是满足要求的最小下标，输出为&nbsp;1 。</li>
</ul>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<ul>
	<li>由于不存在满足要求的下标，输出为&nbsp;-1 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 数位和

> **思考**
>
> 要求最小下标 $i$ 使得 $\textit{nums}[i]$ 的数位和等于 $i$。从 $0$ 起枚举即可，先出现者即最小。
>
> 数位和按除 $10$ 累加，找不到则返回 $-1$。线性扫描已足够。

我们可以从下标 $i = 0$ 开始，遍历数组中的每个元素 $x$，计算 $x$ 的数位和 $s$。如果 $s = i$，则返回下标 $i$。如果遍历完所有元素都没有找到满足条件的下标，则返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Digit Sum

> **Thinking**
>
> We need the smallest index $i$ whose digit sum equals $i$. Scanning from $0$ yields the minimum.
>
> Sum digits by dividing by $10$; if none match, return $-1$. A linear scan is enough.

We can start from index $i = 0$ and iterate through each element $x$ in the array, calculating the digit sum $s$ of $x$. If $s = i$, return the index $i$. If no such index is found after traversing all elements, return -1.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["从 i = 0 开始遍历数组元素"]
    A --> B["拆解 nums[i] 各位累加求数位和 s"]
    B --> C{"数位和 s 等于下标 i?"}
    C -->|"是"| Z(["立即返回最小下标 i"])
    C -->|"否"| D{"是否已遍历至末尾?"}
    D -->|"否"| A
    D -->|"是"| E(["未找到返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3550 Smallest Index With Digit Sum Equal to Index.js](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestIndex(nums) {
    for(let i = 0; i < nums.length; ++i){
        let s = 0;
        for(; nums[i] > 0; nums[i] = Math.floor(nums[i] / 10)){
            s += nums[i] % 10;
        }
        if (s === i) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[3550 Smallest Index With Digit Sum Equal to Index.go](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.go)

```go
// @desc see:https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/description/

func smallestIndex(nums []int) int {
	for i, x := range nums {
		s := 0
		for ; x > 0; x /= 10 {
			s += x % 10
		}
		if s == i {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[3550 Smallest Index With Digit Sum Equal to Index.rs](./3550%20Smallest%20Index%20With%20Digit%20Sum%20Equal%20to%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/description/

impl Solution {
    pub fn smallest_index(nums: Vec<i32>) -> i32 {
        for (i, mut x) in nums.into_iter().enumerate() {
            let mut s = 0;
            while x > 0 {
                s += x % 10;
                x /= 10;
            }
            if s == i as i32 {
                return i as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3550](https://leetcode.cn/problems/smallest-index-with-digit-sum-equal-to-index/description/) · [LeetCode #3550](https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/description/)。

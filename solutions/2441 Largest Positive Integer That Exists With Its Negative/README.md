# [2441. 与对应负数同时存在的最大正整数 (Largest Positive Integer That Exists With Its Negative)](https://leetcode.cn/problems/largest-positive-integer-that-exists-with-its-negative/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-positive-integer-that-exists-with-its-negative/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/) | 源码：[JavaScript](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.js) · [Go](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.go) · [Rust](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.rs)

## 题目描述

<p>给你一个 <strong>不包含</strong> 任何零的整数数组 <code>nums</code> ，找出自身与对应的负数都在数组中存在的最大正整数 <code>k</code> 。</p>

<p>返回正整数<em> </em><code>k</code> ，如果不存在这样的整数，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,2,-3,3]
<strong>输出：</strong>3
<strong>解释：</strong>3 是数组中唯一一个满足题目要求的 k 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,10,6,7,-7,1]
<strong>输出：</strong>7
<strong>解释：</strong>数组中存在 1 和 7 对应的负数，7 的值更大。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-10,8,6,7,-2,-3]
<strong>输出：</strong>-1
<strong>解释：</strong>不存在满足题目要求的 k ，返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums[i] != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n \le 1000$，判断 $x$ 与 $-x$ 是否同时出现。放入集合后遍历集合，取同时存在相反数的最大正值；没有则 $-1$。

我们可以用哈希表 $s$ 记录数组中出现的所有元素，用一个变量 $\textit{ans}$ 记录满足题目要求的最大正整数，初始时 $\textit{ans} = -1$。

接下来，我们遍历哈希表 $s$ 中的每个元素 $x$，如果 $s$ 中存在 $-x$，那么我们就更新 $\textit{ans} = \max(\textit{ans}, x)$。

遍历结束后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> With $n\le 1000$, test whether $x$ and $-x$ both occur. Put the values in a set and take the largest $x$ whose opposite is present, or $-1$.

We can use a hash table $s$ to record all elements that appear in the array, and a variable $\textit{ans}$ to record the maximum positive integer that satisfies the problem requirements, initially $\textit{ans} = -1$.

Next, we traverse each element $x$ in the hash table $s$. If $-x$ exists in $s$, then we update $\textit{ans} = \max(\textit{ans}, x)$.

After the traversal ends, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["将元素存入集合 s 去重，初始化 ans = -1"]
    A --> B["遍历集合 s 中的每个整数 x"]
    B --> C{"集合 s 中同时存在相反数 -x?"}
    C -->|"是"| D["更新最大正整数 ans = max(ans, x)"]
    C -->|"否"| E["跳过当前元素"]
    D --> F{"集合元素是否遍历完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2441 Largest Positive Integer That Exists With Its Negative.js](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaxK(nums) {
    let ans = -1;
    const s = new Set(nums);
    for (const x of s){
        if (s.has(-x)) {
            ans = Math.max(ans, x);
        }
    }
    return ans;
}
```

### Go

> 源码：[2441 Largest Positive Integer That Exists With Its Negative.go](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.go)

```go
// @desc see:https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/

func findMaxK(nums []int) int {
	ans := -1
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	for x := range s {
		if s[-x] && ans < x {
			ans = x
		}
	}
	return ans
}
```

### Rust

> 源码：[2441 Largest Positive Integer That Exists With Its Negative.rs](./2441%20Largest%20Positive%20Integer%20That%20Exists%20With%20Its%20Negative.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/

use std::collections::HashSet;
impl Solution {
    pub fn find_max_k(nums: Vec<i32>) -> i32 {
        let s = nums.into_iter().collect::<HashSet<i32>>();
        let mut ans = -1;
        for &x in s.iter() {
            if s.contains(&-x) {
                ans = ans.max(x);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2441](https://leetcode.cn/problems/largest-positive-integer-that-exists-with-its-negative/description/) · [LeetCode #2441](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/)。

# [2475. 数组中不等三元组的数目 (Number of Unequal Triplets in Array)](https://leetcode.cn/problems/number-of-unequal-triplets-in-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unequal-triplets-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unequal-triplets-in-array/description/) | 源码：[JavaScript](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.js) · [Go](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.go) · [Rust](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的正整数数组 <code>nums</code> 。请你找出并统计满足下述条件的三元组 <code>(i, j, k)</code> 的数目：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; k &lt; nums.length</code></li>
	<li><code>nums[i]</code>、<code>nums[j]</code> 和 <code>nums[k]</code> <strong>两两不同</strong> 。
	<ul>
		<li>换句话说：<code>nums[i] != nums[j]</code>、<code>nums[i] != nums[k]</code> 且 <code>nums[j] != nums[k]</code> 。</li>
	</ul>
	</li>
</ul>

<p>返回满足上述条件三元组的数目<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,4,2,4,3]
<strong>输出：</strong>3
<strong>解释：</strong>下面列出的三元组均满足题目条件：
- (0, 2, 4) 因为 4 != 2 != 3
- (1, 2, 4) 因为 4 != 2 != 3
- (2, 3, 4) 因为 2 != 4 != 3
共计 3 个三元组，返回 3 。
注意 (2, 0, 4) 不是有效的三元组，因为 2 &gt; 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1,1]
<strong>输出：</strong>0
<strong>解释：</strong>不存在满足条件的三元组，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n \le 100$，三元组下标有序即可。三重循环比较三数互不相等，约束很小，可以接受。

我们可以直接枚举所有的三元组 $(i, j, k)$，统计所有符合条件的数量。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> With $n\le 100$, ordered triples fit in a triple loop that tests pairwise inequality.

We can directly enumerate all triples $(i, j, k)$ and count all the ones that meet the conditions.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化计数器 ans = 0"]
    A --> B["三重循环枚举满足 i 小于 j 小于 k 的三元组"]
    B --> C{"nums[i]、nums[j]、nums[k] 两两互异?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2475 Number of Unequal Triplets in Array.js](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unequal-triplets-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function unequalTriplets(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n - 2; i++){
        for(let j = i + 1; j < n - 1; j++){
            for(let k = j + 1; k < n; k++){
                if (nums[i] !== nums[j] && nums[j] !== nums[k] && nums[i] !== nums[k]) {
                    ans++;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2475 Number of Unequal Triplets in Array.go](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unequal-triplets-in-array/description/

func unequalTriplets(nums []int) (ans int) {
	n := len(nums)
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			for k := j + 1; k < n; k++ {
				if nums[i] != nums[j] && nums[j] != nums[k] && nums[i] != nums[k] {
					ans++
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2475 Number of Unequal Triplets in Array.rs](./2475%20Number%20of%20Unequal%20Triplets%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unequal-triplets-in-array/description/

impl Solution {
    pub fn unequal_triplets(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0;
        for i in 0..n - 2 {
            for j in i + 1..n - 1 {
                for k in j + 1..n {
                    if nums[i] != nums[j] && nums[j] != nums[k] && nums[i] != nums[k] {
                        ans += 1;
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2475](https://leetcode.cn/problems/number-of-unequal-triplets-in-array/description/) · [LeetCode #2475](https://leetcode.com/problems/number-of-unequal-triplets-in-array/description/)。

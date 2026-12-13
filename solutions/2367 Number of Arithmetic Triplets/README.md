# [2367. 等差三元组的数目 (Number of Arithmetic Triplets)](https://leetcode.cn/problems/number-of-arithmetic-triplets/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-arithmetic-triplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-arithmetic-triplets/description/) | 源码：[JavaScript](./2367%20Number%20of%20Arithmetic%20Triplets.js) · [Go](./2367%20Number%20of%20Arithmetic%20Triplets.go) · [Rust](./2367%20Number%20of%20Arithmetic%20Triplets.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、<strong>严格递增</strong> 的整数数组 <code>nums</code> 和一个正整数 <code>diff</code> 。如果满足下述全部条件，则三元组 <code>(i, j, k)</code> 就是一个 <strong>等差三元组</strong> ：</p>

<ul>
	<li><code>i &lt; j &lt; k</code> ，</li>
	<li><code>nums[j] - nums[i] == diff</code> 且</li>
	<li><code>nums[k] - nums[j] == diff</code></li>
</ul>

<p>返回不同 <strong>等差三元组</strong> 的数目<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,4,6,7,10], diff = 3
<strong>输出：</strong>2
<strong>解释：</strong>
(1, 4, 7) 是等差三元组：7 - 4 == 3 且 4 - 1 == 3 。
(2, 4, 5) 是等差三元组：10 - 7 == 3 且 7 - 4 == 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,6,7,8,9], diff = 2
<strong>输出：</strong>2
<strong>解释：</strong>
(0, 2, 4) 是等差三元组：8 - 6 == 2 且 6 - 4 == 2 。
(1, 3, 5) 是等差三元组：9 - 7 == 2 且 7 - 5 == 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 200</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 200</code></li>
	<li><code>1 &lt;= diff &lt;= 50</code></li>
	<li><code>nums</code> <strong>严格</strong> 递增</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 严格递增数组中数公差为 $\textit{diff}$ 的三元组。 $n \le 200$，三重枚举可以通过。
>
> 用组合枚举三个下标，判断两段差是否都等于 $\textit{diff}$。

我们注意到，数组 $\textit{nums}$ 的长度只有不超过 $200$，因此可以直接暴力枚举 $i$, $j$, $k$，判断是否满足条件，若满足，累加三元组数目。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force

> **Thinking**
>
> Count triples with common difference $\textit{diff}$ in a strictly increasing array. $n \le 200$ allows a triple loop.
>
> Enumerate three indices and test both gaps against $\textit{diff}$.

We notice that the length of the array $\textit{nums}$ is no more than $200$. Therefore, we can directly enumerate $i$, $j$, $k$, and check whether they meet the conditions. If they do, we increment the count of the triplet.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入递增数组 nums 与 diff"]) --> A["初始化三元组计数 ans = 0"]
    A --> B["三重循环枚举下标 i 小于 j 小于 k"]
    B --> C{"nums[j]-nums[i] = diff 且 nums[k]-nums[j] = diff?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回等差三元组数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2367 Number of Arithmetic Triplets.js](./2367%20Number%20of%20Arithmetic%20Triplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-arithmetic-triplets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} diff
 * @return {number}
 */
function arithmeticTriplets(nums, diff) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            for(let k = j + 1; k < n; ++k){
                if (nums[j] - nums[i] === diff && nums[k] - nums[j] === diff) {
                    ++ans;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2367 Number of Arithmetic Triplets.go](./2367%20Number%20of%20Arithmetic%20Triplets.go)

```go
// @desc see:https://leetcode.com/problems/number-of-arithmetic-triplets/description/

func arithmeticTriplets(nums []int, diff int) (ans int) {
	n := len(nums)
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			for k := j + 1; k < n; k++ {
				if nums[j]-nums[i] == diff && nums[k]-nums[j] == diff {
					ans++
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2367 Number of Arithmetic Triplets.rs](./2367%20Number%20of%20Arithmetic%20Triplets.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-arithmetic-triplets/description/

impl Solution {
    pub fn arithmetic_triplets(nums: Vec<i32>, diff: i32) -> i32 {
        let double_diff = diff + diff;
        let mut seen = [false; 201];
        let mut result = 0;

        for num in nums {
            seen[num.cast_unsigned() as usize] = true;

            result += i32::from(
                seen.get((num - double_diff) as usize)
                    .is_some_and(|&first| first && seen[(num - diff) as usize]),
            );
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2367](https://leetcode.cn/problems/number-of-arithmetic-triplets/description/) · [LeetCode #2367](https://leetcode.com/problems/number-of-arithmetic-triplets/description/)。

# [2871. 将数组分割成最多数目的子数组 (Split Array Into Maximum Number of Subarrays)](https://leetcode.cn/problems/split-array-into-maximum-number-of-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-into-maximum-number-of-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/) | 源码：[JavaScript](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.js) · [Go](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.go) · [Rust](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.rs)

## 题目描述

<p>给你一个只包含 <strong>非负</strong>&nbsp;整数的数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>我们定义满足 <code>l &lt;= r</code>&nbsp;的子数组&nbsp;<code>nums[l..r]</code>&nbsp;的分数为&nbsp;<code>nums[l] AND nums[l + 1] AND ... AND nums[r]</code>&nbsp;，其中&nbsp;<strong>AND</strong>&nbsp;是按位与运算。</p>

<p>请你将数组分割成一个或者更多子数组，满足：</p>

<ul>
	<li><strong>每个</strong> 元素都&nbsp;<strong>只</strong>&nbsp;属于一个子数组。</li>
	<li>子数组分数之和尽可能<strong>&nbsp;小</strong>&nbsp;。</li>
</ul>

<p>请你在满足以上要求的条件下，返回<strong>&nbsp;最多</strong>&nbsp;可以得到多少个子数组。</p>

<p>一个 <strong>子数组</strong>&nbsp;是一个数组中一段连续的元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,0,2,0,1,2]
<b>输出：</b>3
<strong>解释：</strong>我们可以将数组分割成以下子数组：
- [1,0] 。子数组分数为 1 AND 0 = 0 。
- [2,0] 。子数组分数为 2 AND 0 = 0 。
- [1,2] 。子数组分数为 1 AND 2 = 0 。
分数之和为 0 + 0 + 0 = 0 ，是我们可以得到的最小分数之和。
在分数之和为 0 的前提下，最多可以将数组分割成 3 个子数组。所以返回 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5,7,1,3]
<b>输出：</b>1
<b>解释：</b>我们可以将数组分割成一个子数组：[5,7,1,3] ，分数为 1 ，这是可以得到的最小总分数。
在总分数为 1 的前提下，最多可以将数组分割成 1 个子数组。所以返回 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> 子数组分数为其中所有数的按位与，拆分后各段分数之和等于整段的与，因而总和最小当且仅当能拆出尽量多的分数为 $0$ 的段。从左到右累积与运算，一旦变为 $0$ 就切一刀；若始终得不到 $0$，整段只能作为一段。

我们初始化一个变量 $\textit{score}$，用来记录当前子数组的分数，初始时 $\textit{score} = -1$。然后我们遍历数组，对于每个元素 $\textit{num}$，我们将 $\textit{score}$ 与 $\textit{num}$ 进行按位与运算，然后将结果赋值给 $\textit{score}$。如果 $\textit{score} = 0$，说明当前子数组的分数为 $0$，我们就可以将当前子数组分割出来，然后将 $\textit{score}$ 重置为 $-1$。最后我们返回分割出的子数组的个数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Bitwise Operation

> **Thinking**
>
> A subarray's score is the bitwise AND of its elements, so the sum of scores after splitting equals the AND of the whole array. The sum is minimized by cutting as many zero-score pieces as possible. Accumulate AND from the left and cut whenever it becomes $0$; if it never does, the array stays one piece.

We initialize a variable $\textit{score}$ to record the score of the current subarray, and set $\textit{score}=-1$ initially. Then we traverse the array, for each element $\textit{num}$, we perform a bitwise AND operation between $\textit{score}$ and $\textit{num}$, and assign the result to $\textit{score}$. If $\textit{score}=0$, it means the score of the current subarray is 0, so we can split the current subarray and reset $\textit{score}$ to $-1$. Finally, we return the number of split subarrays.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans=1, score=-1"]
    A --> B["遍历元素 num"]
    B --> C["更新 score = score & num"]
    C --> D{"score == 0?"}
    D -->|"是"| E["重置 score=-1 且 ans 加 1"]
    D -->|"否"| F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["ans==1 返 1 否则返 ans-1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2871 Split Array Into Maximum Number of Subarrays.js](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubarrays(nums) {
    let [ans, score] = [
        1,
        -1
    ];
    for (const num of nums){
        score &= num;
        if (score === 0) {
            --score;
            ++ans;
        }
    }
    return ans == 1 ? 1 : ans - 1;
}
```

### Go

> 源码：[2871 Split Array Into Maximum Number of Subarrays.go](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/

func maxSubarrays(nums []int) int {
	ans, score := 1, -1
	for _, num := range nums {
		score &= num
		if score == 0 {
			score--
			ans++
		}
	}
	if ans == 1 {
		return 1
	}
	return ans - 1
}
```

### Rust

> 源码：[2871 Split Array Into Maximum Number of Subarrays.rs](./2871%20Split%20Array%20Into%20Maximum%20Number%20of%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/

impl Solution {
    pub fn max_subarrays(nums: Vec<i32>) -> i32 {
        let mut and = -1;
        let mut zeros = 0;

        for num in nums {
            and &= num;

            if and == 0 {
                and = -1;
                zeros += 1;
            }
        }

        u32::max(zeros, 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2871](https://leetcode.cn/problems/split-array-into-maximum-number-of-subarrays/description/) · [LeetCode #2871](https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/)。

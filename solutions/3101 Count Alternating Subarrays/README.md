# [3101. 交替子数组计数 (Count Alternating Subarrays)](https://leetcode.cn/problems/count-alternating-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-alternating-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-alternating-subarrays/description/) | 源码：[JavaScript](./3101%20Count%20Alternating%20Subarrays.js) · [Go](./3101%20Count%20Alternating%20Subarrays.go) · [Rust](./3101%20Count%20Alternating%20Subarrays.rs)

## 题目描述

<p>给你一个<span data-keyword="binary-array">二进制数组 </span><code>nums</code> 。</p>

<p>如果一个<span data-keyword="subarray-nonempty">子数组</span>中 <strong>不存在 </strong>两个 <strong>相邻 </strong>元素的值 <strong>相同</strong> 的情况，我们称这样的子数组为 <strong>交替子数组 </strong>。</p>

<p>返回数组 <code>nums</code> 中交替子数组的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>
<!-- 解释示例1的交替子数组 -->

<p>以下子数组是交替子数组：<code>[0]</code> 、<code>[1]</code> 、<code>[1]</code> 、<code>[1]</code> 以及 <code>[0,1]</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>
<!-- 解释示例2的交替子数组 -->

<p>数组的每个子数组都是交替子数组。可以统计在内的子数组共有 10 个。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 不是 <code>0</code> 就是 <code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 交替子数组要求相邻元素互异。若枚举全部 $O(n^2)$ 个区间再逐段检查，大量相邻比较会被重复执行。
>
> 以 $i$ 结尾的交替子数组，要么只含 $\textit{nums}[i]$，要么在 $\textit{nums}[i] \neq \textit{nums}[i-1]$ 时把以 $i-1$ 结尾的段整体延长一位。相等则此前的交替段无法越过 $i$。
>
> 为此维护以当前位置结尾的交替长度 $s$，相邻不同则加一，否则重置为 $1$，并累加到答案。一遍扫描即可统计全部合法子数组。

我们可以枚举以每个位置结尾的子数组，计算满足条件的子数组的数量，累加所有位置的满足条件的子数组的数量即可。

具体地，我们定义变量 $s$ 表示以元素 $\textit{nums}[i]$ 结尾的满足条件的子数组的数量，初始时我们将 $s$ 置为 $1$，表示以第一个元素结尾的满足条件的子数组的数量为 $1$。

接下来，我们从第二个元素开始遍历数组，对于每个位置 $i$，我们根据 $\textit{nums}[i]$ 和 $\textit{nums}[i-1]$ 的关系更新 $s$ 的值：

- 如果 $\textit{nums}[i] \neq \textit{nums}[i-1]$，则 $s$ 的值增加 $1$，即 $s = s + 1$；
- 如果 $\textit{nums}[i] = \textit{nums}[i-1]$，则 $s$ 的值重置为 $1$，即 $s = 1$。

然后，我们将 $s$ 的值累加到答案中，继续遍历数组的下一个位置，直到遍历完整个数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> An alternating subarray has distinct adjacent values. Enumerating all $O(n^2)$ intervals and scanning each one repeats the same neighbor checks.
>
> Subarrays ending at $i$ are either the singleton $\textit{nums}[i]$, or an extension of those ending at $i-1$ when $\textit{nums}[i] \neq \textit{nums}[i-1]$. Equality cuts every longer alternating run.
>
> Keep the alternating length $s$ ending at the current index, increment it on a change and reset it to $1$ otherwise, then add $s$ to the answer. One pass counts every valid subarray.

We can enumerate the subarrays ending at each position, calculate the number of subarrays that meet the conditions, and sum up the number of subarrays that meet the conditions at all positions.

Specifically, we define a variable $s$ to represent the number of subarrays that meet the conditions and end with the element $\textit{nums}[i]$. Initially, we set $s$ to $1$, which means the number of subarrays that meet the conditions and end with the first element is $1$.

Next, we start to traverse the array from the second element. For each position $i$, we update the value of $s$ based on the relationship between $\textit{nums}[i]$ and $\textit{nums}[i-1]$:

- If $\textit{nums}[i] \neq \textit{nums}[i-1]$, the value of $s$ increases by $1$, that is, $s = s + 1$;
- If $\textit{nums}[i] = \textit{nums}[i-1]$, the value of $s$ is reset to $1$, that is, $s = 1$.

Then, we add the value of $s$ to the answer and continue to traverse the next position of the array until the entire array is traversed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["初始化总数 ans = 1 与当前交替长 s = 1"]
    A --> B["从下标 i = 1 向右遍历"]
    B --> C{"nums[i] ≠ nums[i-1]?"}
    C -->|"是"| D["交替段延长: s = s + 1"]
    C -->|"否"| E["连续相同重置: s = 1"]
    D --> F["累加 ans += s"]
    E --> F
    F --> Z(["返回交替子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3101 Count Alternating Subarrays.js](./3101%20Count%20Alternating%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-alternating-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countAlternatingSubarrays(nums) {
    let [ans, s] = [
        1,
        1
    ];
    for(let i = 1; i < nums.length; ++i){
        s = nums[i] !== nums[i - 1] ? s + 1 : 1;
        ans += s;
    }
    return ans;
}
```

### Go

> 源码：[3101 Count Alternating Subarrays.go](./3101%20Count%20Alternating%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-alternating-subarrays/description/

func countAlternatingSubarrays(nums []int) int64 {
	ans, s := int64(1), int64(1)
	for i, x := range nums[1:] {
		if x != nums[i] {
			s++
		} else {
			s = 1
		}
		ans += s
	}
	return ans
}
```

### Rust

> 源码：[3101 Count Alternating Subarrays.rs](./3101%20Count%20Alternating%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-alternating-subarrays/description/

impl Solution {
    pub fn count_alternating_subarrays(nums: Vec<i32>) -> i64 {
        let mut result = 0_u64;
        let mut length = 0;
        let mut prev = 0;

        for num in nums {
            if num == prev {
                result += length * (length + 1) / 2;
                length = 1;
            } else {
                length += 1;
                prev = num;
            }
        }

        result += length * (length + 1) / 2;

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3101](https://leetcode.cn/problems/count-alternating-subarrays/description/) · [LeetCode #3101](https://leetcode.com/problems/count-alternating-subarrays/description/)。

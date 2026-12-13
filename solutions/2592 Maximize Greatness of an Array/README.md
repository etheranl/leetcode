# [2592. 最大化数组的伟大值 (Maximize Greatness of an Array)](https://leetcode.cn/problems/maximize-greatness-of-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-greatness-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-greatness-of-an-array/description/) | 源码：[JavaScript](./2592%20Maximize%20Greatness%20of%20an%20Array.js) · [Go](./2592%20Maximize%20Greatness%20of%20an%20Array.go) · [Rust](./2592%20Maximize%20Greatness%20of%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 0 开始的整数数组&nbsp;<code>nums</code>&nbsp;。你需要将&nbsp;<code>nums</code>&nbsp;重新排列成一个新的数组&nbsp;<code>perm</code>&nbsp;。</p>

<p>定义 <code>nums</code>&nbsp;的 <strong>伟大值</strong>&nbsp;为满足&nbsp;<code>0 &lt;= i &lt; nums.length</code>&nbsp;且&nbsp;<code>perm[i] &gt; nums[i]</code>&nbsp;的下标数目。</p>

<p>请你返回重新排列 <code>nums</code>&nbsp;后的 <strong>最大</strong>&nbsp;伟大值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,3,5,2,1,3,1]
<b>输出：</b>4
<b>解释：</b>一个最优安排方案为 perm = [2,5,1,3,3,1,1] 。
在下标为 0, 1, 3 和 4 处，都有 perm[i] &gt; nums[i] 。因此我们返回 4 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>3
<b>解释：</b>最优排列为 [2,3,4,1] 。
在下标为 0, 1 和 2 处，都有 perm[i] &gt; nums[i] 。因此我们返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 排列 $\textit{perm}$ 的伟大程度是 $\textit{perm}[i]>\textit{nums}[i]$ 的位置数，求最大值。这是两侧多重集相同的配对，应让较大值去压过尽可能多的较小数。
>
> 排序后用双指针：从左到右扫较大候选 $x$，若它严格大于当前未被压过的 $\textit{nums}[i]$ 则配对成功。能压过的个数即答案。

我们可以先将数组 $\textit{nums}$ 进行排序。

接下来定义一个指针 $i$，初始时指向数组 $\textit{nums}$ 的第一个元素。然后遍历数组 $\textit{nums}$，对于遍历到的每个元素 $x$，如果 $x$ 大于 $\textit{nums}[i]$，则将指针 $i$ 向右移动一位。

最后返回指针 $i$ 的值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Greatness is how many positions satisfy $\textit{perm}[i]>\textit{nums}[i]$; $\textit{perm}$ is a rearrangement of $\textit{nums}$. The same multiset should pair larger values against as many smaller ones as possible.
>
> After sorting, scan candidates $x$ from the left and pair $x$ with the next unmatched $\textit{nums}[i]$ whenever $x$ is strictly larger. The number of successful pairs is the answer.

We can sort the array $\textit{nums}$ first.

Then we define a pointer $i$ pointing to the first element of the array $\textit{nums}$. We traverse the array $\textit{nums}$, and for each element $x$ we encounter, if $x$ is greater than $\textit{nums}[i]$, then we move the pointer $i$ to the right.

Finally, we return the value of the pointer $i$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 升序排序"]
    A --> B["初始化慢指针 i = 0"]
    B --> C["依次遍历元素 x"]
    C --> D{"x 大于 nums[i]?"}
    D -->|"是"| E["匹配成功 i += 1"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回 i"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2592 Maximize Greatness of an Array.js](./2592%20Maximize%20Greatness%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximizeGreatness(nums) {
    nums.sort((a, b)=>a - b);
    let i = 0;
    for (const x of nums){
        if (x > nums[i]) {
            i += 1;
        }
    }
    return i;
}
```

### Go

> 源码：[2592 Maximize Greatness of an Array.go](./2592%20Maximize%20Greatness%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/

func maximizeGreatness(nums []int) int {
	sort.Ints(nums)
	i := 0
	for _, x := range nums {
		if x > nums[i] {
			i++
		}
	}
	return i
}
```

### Rust

> 源码：[2592 Maximize Greatness of an Array.rs](./2592%20Maximize%20Greatness%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/

impl Solution {
    pub fn maximize_greatness(nums: Vec<i32>) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable();

        let iter_1 = nums.iter().copied();
        let mut iter_2 = iter_1.clone();
        let mut result = 0;

        for num in iter_1 {
            if iter_2.any(|x| x > num) {
                result += 1;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2592](https://leetcode.cn/problems/maximize-greatness-of-an-array/description/) · [LeetCode #2592](https://leetcode.com/problems/maximize-greatness-of-an-array/description/)。

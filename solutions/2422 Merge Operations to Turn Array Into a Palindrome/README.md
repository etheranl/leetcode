# [2422. 使用合并操作将数组转换为回文序列 (Merge Operations to Turn Array Into a Palindrome) 🔒](https://leetcode.cn/problems/merge-operations-to-turn-array-into-a-palindrome/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-operations-to-turn-array-into-a-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/) | 源码：[JavaScript](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.js) · [Go](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.go) · [Rust](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.rs)

## 题目描述

<p>给定一个由&nbsp;<strong>正整数&nbsp;</strong>组成的数组 <code>nums</code>。</p>

<p>可以对阵列执行如下操作，<strong>次数不限</strong>:</p>

<ul>
	<li>选择任意两个&nbsp;<strong>相邻&nbsp;</strong>的元素并用它们的&nbsp;<strong>和</strong>&nbsp;<strong>替换&nbsp;</strong>它们。
    <ul>
    	<li>例如，如果 <code>nums = [1,<u>2,3</u>,1]</code>，则可以应用一个操作使其变为 <code>[1,5,1]</code>。</li>
    </ul>
    </li>
</ul>

<p>返回<em>将数组转换为&nbsp;<strong>回文序列&nbsp;</strong>所需的&nbsp;<strong>最小&nbsp;</strong>操作数。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,3,2,1,2,3,1]
<strong>输出:</strong> 2
<strong>解释:</strong> 我们可以通过以下 2 个操作将数组转换为回文:
- 在数组的第 4 和第 5 个元素上应用该操作，nums 将等于 [4,3,2,<strong><u>3</u></strong>,3,1].
- 在数组的第 5 和第 6 个元素上应用该操作，nums 将等于 [4,3,2,3,<strong><u>4</u></strong>].
数组 [4,3,2,3,4] 是一个回文序列。
可以证明，2 是所需的最小操作数。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4]
<strong>输出:</strong> 3
<strong>解释:</strong> 我们在任意位置进行 3 次运算，最后得到数组 [10]，它是一个回文序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 合并只能把相邻数相加，目标是回文，操作次数应尽量少。两端最终必须相等，因此应从外向内配对：当前左右和谁更小，就在较小一侧继续合并。
>
> 双指针维护左右累计和 $a$、 $b$：较小一侧并入下一个元素并计数，相等则同时内收。每个元素至多被并入一次，线性完成。

定义两个指针 $i$ 和 $j$，分别指向数组的首尾，用变量 $a$ 和 $b$ 分别表示首尾两个元素的值，变量 $\textit{ans}$ 表示操作次数。

如果 $a \lt b$，我们将指针 $i$ 向右移动一位，即 $i \leftarrow i + 1$，然后将 $a$ 加上指针 $i$ 指向的元素的值，即 $a \leftarrow a + \textit{nums}[i]$，同时将操作次数加一，即 $\textit{ans} \leftarrow \textit{ans} + 1$。

如果 $a \gt b$，我们将指针 $j$ 向左移动一位，即 $j \leftarrow j - 1$，然后将 $b$ 加上指针 $j$ 指向的元素的值，即 $b \leftarrow b + \textit{nums}[j]$，同时将操作次数加一，即 $\textit{ans} \leftarrow \textit{ans} + 1$。

否则，说明 $a = b$，此时我们将指针 $i$ 向右移动一位，即 $i \leftarrow i + 1$，将指针 $j$ 向左移动一位，即 $j \leftarrow j - 1$，并且更新 $a$ 和 $b$ 的值，即 $a \leftarrow \textit{nums}[i]$ 以及 $b \leftarrow \textit{nums}[j]$。

循环上述过程，直至指针 $i \ge j$，返回操作次数 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> Merges add adjacent values and should be few; the array must become a palindrome. The two ends must finish equal, so pair from the outside: merge on the side whose running sum is smaller.
>
> Two pointers hold sums $a$ and $b$. Advance the smaller side and count a merge; on equality, move both inward. Each element is absorbed at most once.

Define two pointers $i$ and $j$, pointing to the beginning and end of the array respectively, use variables $a$ and $b$ to represent the values of the first and last elements, and variable $\textit{ans}$ to represent the number of operations.

If $a < b$, we move the pointer $i$ one step to the right, i.e., $i \leftarrow i + 1$, then add the value of the element pointed to by $i$ to $a$, i.e., $a \leftarrow a + \textit{nums}[i]$, and increment the operation count by one, i.e., $\textit{ans} \leftarrow \textit{ans} + 1$.

If $a > b$, we move the pointer $j$ one step to the left, i.e., $j \leftarrow j - 1$, then add the value of the element pointed to by $j$ to $b$, i.e., $b \leftarrow b + \textit{nums}[j]$, and increment the operation count by one, i.e., $\textit{ans} \leftarrow \textit{ans} + 1$.

Otherwise, it means $a = b$, at this time we move the pointer $i$ one step to the right, i.e., $i \leftarrow i + 1$, move the pointer $j$ one step to the left, i.e., $j \leftarrow j - 1$, and update the values of $a$ and $b$, i.e., $a \leftarrow \textit{nums}[i]$ and $b \leftarrow \textit{nums}[j]$.

Repeat the above process until $i \ge j$, return the operation count $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["双指针 left、right 指向首尾，记两端和 leftSum、rightSum"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回最少合并次数 result"])
    B -->|"是"| C{"比较 leftSum 与 rightSum?"}
    C -->|"相等"| D["同时内收 left 加 1、right 减 1"]
    C -->|"leftSum 更小"| E["左端并入下位元素，合并次数加 1"]
    C -->|"rightSum 更小"| F["右端并入前位元素，合并次数加 1"]
    D --> B
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2422 Merge Operations to Turn Array Into a Palindrome.js](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function(nums) {
  let left = 0;
  let right = nums.length - 1;
  let leftSum = nums[left];
  let rightSum = nums[right];
  let result = 0;

  while (left < right) {
    if (leftSum === rightSum) {
      left++;
      right--;
      if (left <= right) {
        leftSum = nums[left];
        rightSum = nums[right];
      }
    } else if (leftSum < rightSum) {
      left++;
      leftSum += nums[left];
      result++;
    } else {
      right--;
      rightSum += nums[right];
      result++;
    }
  }

  return result;
};
```

### Go

> 源码：[2422 Merge Operations to Turn Array Into a Palindrome.go](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/

func minimumOperations(nums []int) int {
	i, j := 0, len(nums)-1
	a, b := nums[i], nums[j]
	ans := 0
	for i < j {
		if a < b {
			i++
			a += nums[i]
			ans++
		} else if b < a {
			j--
			b += nums[j]
			ans++
		} else {
			i, j = i+1, j-1
			a, b = nums[i], nums[j]
		}
	}
	return ans
}
```

### Rust

> 源码：[2422 Merge Operations to Turn Array Into a Palindrome.rs](./2422%20Merge%20Operations%20to%20Turn%20Array%20Into%20a%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut i = 0usize;
        let mut j = nums.len() - 1;
        let mut a = nums[i] as i64;
        let mut b = nums[j] as i64;
        let mut ans = 0;
        while i < j {
            if a < b {
                i += 1;
                a += nums[i] as i64;
                ans += 1;
            } else if b < a {
                j -= 1;
                b += nums[j] as i64;
                ans += 1;
            } else {
                i += 1;
                j -= 1;
                a = nums[i] as i64;
                b = nums[j] as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2422](https://leetcode.cn/problems/merge-operations-to-turn-array-into-a-palindrome/description/) · [LeetCode #2422](https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/)。

# [169. 多数元素 (Majority Element)](https://leetcode.cn/problems/majority-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`分治`、`计数`、`排序`、`摩尔投票算法`
>
> [力扣中文题面](https://leetcode.cn/problems/majority-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/majority-element/description/) | 源码：[JavaScript](./169%20Majority%20Element.js) · [Go](./169%20Majority%20Element.go) · [Rust](./169%20Majority%20Element.rs)

## 题目描述

<p>给定一个大小为 <code>n</code><em> </em>的数组&nbsp;<code>nums</code> ，返回其中的多数元素。多数元素是指在数组中出现次数 <strong>大于</strong>&nbsp;<code>⌊ n/2 ⌋</code>&nbsp;的元素。</p>

<p>你可以假设数组是非空的，并且给定的数组总是存在多数元素。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,3]
<strong>输出：</strong>3</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,1,1,1,2,2]
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>输入保证数组中一定有一个多数元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>尝试设计时间复杂度为 O(n)、空间复杂度为 O(1) 的算法解决此问题。</p>

## 解题思路（中文）

### 方法一：摩尔投票法

> **思考**
>
> 多数元素出现次数超过 $\lfloor n/2\rfloor$，题目保证存在。哈希计数或排序都能做，进阶要 $O(n)$ 时间、 $O(1)$ 空间。 $n\le 5\times 10^4$。
>
> 摩尔投票把不同元素两两抵消：计数器归零就换候选人。多数元素无法被完全抵消，一趟结束后的候选人即答案，无需第二趟确认。

摩尔投票法的基本步骤如下：

初始化元素 $m$，并初始化计数器 $\textit{cnt}=0$。接下来，对于输入列表中每一个元素 $x$：

1. 如果 $\textit{cnt}=0$，那么 $m=x$ 并且 $\textit{cnt}=1$；
1. 否则，如果 $m=x$，那么 $\textit{cnt} = \textit{cnt} + 1$，否则 $\textit{cnt} = \textit{cnt} - 1$。

一般而言，摩尔投票法需要对输入的列表进行**两次遍历**。在第一次遍历中，我们生成候选值 $m$，如果存在多数，那么该候选值就是多数值。在第二次遍历中，只需要简单地计算候选值的频率，以确认是否是多数值。由于本题已经明确说明存在多数值，所以第一次遍历结束后，直接返回 $m$ 即可，无需二次遍历确认是否是多数值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Moore Voting Algorithm

> **Thinking**
>
> The majority value appears more than $\lfloor n/2\rfloor$ times and is guaranteed. Counting or sorting works; the follow-up wants $O(n)$ time and $O(1)$ space. $n\le 5\times 10^4$.
>
> Boyer–Moore cancels distinct values in pairs. When the counter hits zero we change candidate. The majority cannot be fully cancelled, so the candidate after one pass is the answer; a second pass is unnecessary.

The basic steps of the Moore voting algorithm are as follows:

Initialize the element $m$ and initialize the counter $\textit{cnt} = 0$. Then, for each element $x$ in the input list:

1. If $\textit{cnt} = 0$, then $m = x$ and $\textit{cnt} = 1$;
1. Otherwise, if $m = x$, then $\textit{cnt} = \textit{cnt} + 1$, otherwise $\textit{cnt} = \textit{cnt} - 1$.

In general, the Moore voting algorithm requires **two passes** over the input list. In the first pass, we generate the candidate value $m$, and if there is a majority, the candidate value is the majority value. In the second pass, we simply compute the frequency of the candidate value to confirm whether it is the majority value. Since this problem has clearly stated that there is a majority value, we can directly return $m$ after the first pass, without the need for a second pass to confirm whether it is the majority value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化候选数 m = 0, 票数 cnt = 0"]
    A --> B["遍历元素 x"]
    B --> C{"cnt 是否等于 0?"}
    C -->|"是"| D["更换候选数 m = x, cnt = 1"]
    C -->|"否"| E["x 等于 m 则 cnt++, 否则抵消 cnt--"]
    D --> F{"是否遍历完数组?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最终候选数 m"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[169 Majority Element.js](./169%20Majority%20Element.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc https://leetcode.com/problems/majority-element/description/
*/

/**
 * @param {number[]} nums
 * @return {number}
 */


// solution one
// var majorityElement = function (nums) {
//   nums.sort();
//   return nums[~~(nums.length / 2)];
// };

// solution two
var majorityElement = function (nums) {
  let map = {},
    result = 0,
    len = nums.length / 2;
  nums.some((num) => {
    if (map[num] === undefined) {
      map[num] = 1
    } else {
      map[num]++
    }
    if (map[num] > len) {
      result = num
      return true
    }
    return false
  })
  return result
};


majorityElement([1, 2, 3, 4, 2, 3, 3])
```

### Go

> 源码：[169 Majority Element.go](./169%20Majority%20Element.go)

```go
// @desc see:https://leetcode.com/problems/majority-element/description/

func majorityElement(nums []int) int {
	var cnt, m int
	for _, x := range nums {
		if cnt == 0 {
			m, cnt = x, 1
		} else {
			if m == x {
				cnt++
			} else {
				cnt--
			}
		}
	}
	return m
}
```

### Rust

> 源码：[169 Majority Element.rs](./169%20Majority%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/majority-element/description/

impl Solution {
    pub fn majority_element(nums: Vec<i32>) -> i32 {
        let mut m = 0;
        let mut cnt = 0;
        for &x in nums.iter() {
            if cnt == 0 {
                m = x;
                cnt = 1;
            } else {
                cnt += if m == x { 1 } else { -1 };
            }
        }
        m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #169](https://leetcode.cn/problems/majority-element/description/) · [LeetCode #169](https://leetcode.com/problems/majority-element/description/)。

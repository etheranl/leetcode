# [414. 第三大的数 (Third Maximum Number)](https://leetcode.cn/problems/third-maximum-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/third-maximum-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/third-maximum-number/description/) | 源码：[JavaScript](./414%20Third%20Maximum%20Number.js) · [Go](./414%20Third%20Maximum%20Number.go) · [Rust](./414%20Third%20Maximum%20Number.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>。</p>

<p>返回此数组中 <strong>第三大的数</strong> 。如果不存在，则返回数组中 <strong>最大</strong> 的数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[3, 2, 1]
<strong>输出：</strong>1
<strong>解释：</strong>第三大的数是 1 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>[1, 2]
<strong>输出：</strong>2
<strong>解释：</strong>第三大的数不存在, 所以返回最大的数 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>[2, 2, 3, 1]
<strong>输出：</strong>1
<strong>解释：</strong>注意，要求返回第三大的数，是指在所有不同数字中排第三大的数。
此例中存在两个值为 2 的数，它们都排第二。在所有不同数字中排第三大的数为 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能设计一个时间复杂度 <code>O(n)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 求第三大且需去重。排序后去重再取下标可行，但题目希望线性时间、常数空间。
>
> 维护三个变量 $m_1>m_2>m_3$，遇到已记录的值跳过，插入时整体右移。遍历结束若 $m_3$ 仍为哨兵，说明不足三个不同值，返回最大值。
>
> 相等必须跳过，否则同一数字会占满三个槽位。

我们可以使用三个变量 $m_1$, $m_2$, $m_3$ 分别表示数组中的第一大、第二大和第三大的数。初始时，我们将这三个变量都赋值为负无穷大。

然后，我们遍历数组中的每个数，对于每个数，我们将其与 $m_1$, $m_2$, $m_3$ 进行比较，根据比较的结果更新这三个变量。具体地，我们遍历数组中的每个数，对于每个数：

- 如果这个数等于 $m_1$, $m_2$, $m_3$ 中的任何一个，我们跳过这个数；
- 如果这个数大于 $m_1$，我们将 $m_1$, $m_2$, $m_3$ 的值更新为 $m_2$, $m_3$, 这个数；
- 如果这个数大于 $m_2$，我们将 $m_2$, $m_3$ 的值更新为 $m_3$, 这个数；
- 如果这个数大于 $m_3$，我们将 $m_3$ 的值更新为这个数。

最后，如果 $m_3$ 的值没有被更新，说明数组中不存在第三大的数，那么我们返回 $m_1$，否则我们返回 $m_3$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> We need the third distinct maximum. Sorting and unique-ing works, but the follow-up asks for a linear scan and constant extra memory.
>
> Keep $m_1>m_2>m_3$, skip a value already stored, and shift the triple when inserting. If $m_3$ stays at the sentinel, fewer than three distinct values exist and the maximum is the answer.
>
> Duplicates must be skipped, or one number would occupy all three slots.

We can use three variables $m_1$, $m_2$, and $m_3$ to represent the first, second, and third largest numbers in the array respectively. Initially, we set these three variables to negative infinity.

Then, we iterate through each number in the array. For each number:

- If it equals any of $m_1$, $m_2$, or $m_3$, we skip this number.
- If it is greater than $m_1$, we update the values of $m_1$, $m_2$, and $m_3$ to $m_2$, $m_3$, and this number respectively.
- If it is greater than $m_2$, we update the values of $m_2$ and $m_3$ to $m_3$ and this number respectively.
- If it is greater than $m_3$, we update the value of $m_3$ to this number.

Finally, if the value of $m_3$ has not been updated, it means that there is no third largest number in the array, so we return $m_1$. Otherwise, we return $m_3$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化三名候选 a = b = c = 负无穷"]
    A --> B["遍历每个元素 num，若与 a, b, c 相等则跳过"]
    B --> C{"比较 num 与 a, b, c 大小?"}
    C -->|"num 大于 a"| D["依次右移更新 [a, b, c] = [num, a, b]"]
    C -->|"num 大于 b"| E["右移更新 [b, c] = [num, b]"]
    C -->|"num 大于 c"| F["更新 c = num"]
    D --> B
    E --> B
    F --> B
    B --> Z(["若 c 仍为负无穷返回 a，否则返回 c"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[414 Third Maximum Number.js](./414%20Third%20Maximum%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/third-maximum-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function (nums) {
  let a = -Infinity, b = -Infinity, c = -Infinity;
  for (const num of nums) {
    if (num === a || num === b || num === c) continue;
    if (num > a) [a, b, c] = [num, a, b];
    else if (num > b) [b, c] = [num, b];
    else if (num > c) c = num;
  }
  return c === -Infinity ? a : c;
};
```

### Go

> 源码：[414 Third Maximum Number.go](./414%20Third%20Maximum%20Number.go)

```go
// @desc see:https://leetcode.com/problems/third-maximum-number/description/

func thirdMax(nums []int) int {
	m1, m2, m3 := math.MinInt64, math.MinInt64, math.MinInt64
	for _, num := range nums {
		if num == m1 || num == m2 || num == m3 {
			continue
		}
		if num > m1 {
			m3, m2, m1 = m2, m1, num
		} else if num > m2 {
			m3, m2 = m2, num
		} else if num > m3 {
			m3 = num
		}
	}
	if m3 != math.MinInt64 {
		return m3
	}
	return m1
}
```

### Rust

> 源码：[414 Third Maximum Number.rs](./414%20Third%20Maximum%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/third-maximum-number/description/

use std::cmp::Ordering;
use std::mem;

impl Solution {
    pub fn third_max(nums: Vec<i32>) -> i32 {
        let mut iter = nums.into_iter();
        let mut first = iter.next().unwrap();

        while let Some(mut second) = iter.next() {
            match second.cmp(&first) {
                Ordering::Less => {}
                Ordering::Equal => continue,
                Ordering::Greater => mem::swap(&mut first, &mut second),
            }

            while let Some(mut third) = iter.next() {
                match third.cmp(&second) {
                    Ordering::Less => {}
                    Ordering::Equal => continue,
                    Ordering::Greater => match third.cmp(&first) {
                        Ordering::Less => mem::swap(&mut second, &mut third),
                        Ordering::Equal => continue,
                        Ordering::Greater => third = mem::replace(&mut second, mem::replace(&mut first, third)),
                    },
                }

                for num in iter {
                    if num > third {
                        match num.cmp(&second) {
                            Ordering::Less => third = num,
                            Ordering::Equal => {}
                            Ordering::Greater => match num.cmp(&first) {
                                Ordering::Less => third = mem::replace(&mut second, num),
                                Ordering::Equal => {}
                                Ordering::Greater => third = mem::replace(&mut second, mem::replace(&mut first, num)),
                            },
                        }
                    }
                }

                return third;
            }

            break;
        }

        first
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #414](https://leetcode.cn/problems/third-maximum-number/description/) · [LeetCode #414](https://leetcode.com/problems/third-maximum-number/description/)。

# [229. 多数元素 II (Majority Element II)](https://leetcode.cn/problems/majority-element-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`、`摩尔投票算法`
>
> [力扣中文题面](https://leetcode.cn/problems/majority-element-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/majority-element-ii/description/) | 源码：[JavaScript](./229%20Majority%20Element%20II.js) · [Go](./229%20Majority%20Element%20II.go) · [Rust](./229%20Majority%20Element%20II.rs)

## 题目描述

<p>给定一个大小为&nbsp;<em>n&nbsp;</em>的整数数组，找出其中所有出现超过&nbsp;<code>⌊n / 3⌋</code>&nbsp;次的元素。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,3]
<strong>输出：</strong>[3]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>[1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2]
<strong>输出：</strong>[1,2]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>尝试设计时间复杂度为 O(n)、空间复杂度为 O(1)的算法解决此问题。</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 出现超过 $\lfloor n/3\rfloor$ 次的值至多两个，哈希计数可行但要用额外空间。Boyer–Moore 可同时维护两个候选及其抵消计数。
>
> 扫描时与候选相同则加票，否则在两计数均为正时同时减一；最后再扫一遍确认真实次数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> At most two values can appear more than $\lfloor n/3\rfloor$ times. Hashing works but uses extra memory. Boyer–Moore can keep two candidates and their offsetting counts.
>
> A match increments a count; otherwise both counts decrement when they are positive. A second pass verifies the true frequencies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化两候选 a, b 及票数 cA = 0, cB = 0"]
    A --> B["遍历 nums: 匹配候选则加票"]
    B --> C{"都不匹配时是否有 0 票槽?"}
    C -->|"有"| D["替换空槽候选并置票数为 1"]
    C -->|"无"| E["两候选票数同时减 1 相互抵消"]
    D --> F["二次遍历统计 a, b 真实出现次数"]
    E --> F
    F --> Z(["输出次数大于 ⌊n/3⌋ 的候选"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[229 Majority Element II.js](./229%20Majority%20Element%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/majority-element-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function (nums) {
  let a = null, b = null, countA = 0, countB = 0;
  for (const num of nums) {
    if (num === a) countA++;
    else if (num === b) countB++;
    else if (countA === 0) {
      a = num;
      countA = 1;
    } else if (countB === 0) {
      b = num;
      countB = 1;
    } else {
      countA--;
      countB--;
    }
  }
  const count = (x) => nums.reduce((total, num) => total + (num === x ? 1 : 0), 0);
  return [a, b].filter((x) => x !== null && count(x) > nums.length / 3);
};
```

### Go

> 源码：[229 Majority Element II.go](./229%20Majority%20Element%20II.go)

```go
// @desc see:https://leetcode.com/problems/majority-element-ii/description/

func majorityElement(nums []int) []int {
	var n1, n2 int
	m1, m2 := 0, 1
	for _, m := range nums {
		if m == m1 {
			n1++
		} else if m == m2 {
			n2++
		} else if n1 == 0 {
			m1, n1 = m, 1
		} else if n2 == 0 {
			m2, n2 = m, 1
		} else {
			n1, n2 = n1-1, n2-1
		}
	}
	n1, n2 = 0, 0
	for _, m := range nums {
		if m == m1 {
			n1++
		} else if m == m2 {
			n2++
		}
	}
	var ans []int
	if n1 > len(nums)/3 {
		ans = append(ans, m1)
	}
	if n2 > len(nums)/3 {
		ans = append(ans, m2)
	}
	return ans
}
```

### Rust

> 源码：[229 Majority Element II.rs](./229%20Majority%20Element%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/majority-element-ii/description/

impl Solution {
    pub fn majority_element(nums: Vec<i32>) -> Vec<i32> {
        let mut result_1 = 0;
        let mut votes_1 = 0;
        let mut result_2 = 0;
        let mut votes_2 = 0;

        for &num in &nums {
            if num == result_1 {
                votes_1 += 1;
            } else if num == result_2 {
                votes_2 += 1;
            } else if votes_1 == 0 {
                result_1 = num;
                votes_1 = 1;
            } else if votes_2 == 0 {
                result_2 = num;
                votes_2 = 1;
            } else {
                votes_1 -= 1;
                votes_2 -= 1;
            }
        }

        let mut result = Vec::with_capacity(2);
        let mut count_1 = 0;
        let mut count_2 = 0;

        for &num in &nums {
            if num == result_1 {
                count_1 += 1;
            } else if num == result_2 {
                count_2 += 1;
            }
        }

        let one_third = nums.len() / 3;

        if count_1 > one_third {
            result.push(result_1);
        }

        if count_2 > one_third {
            result.push(result_2);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #229](https://leetcode.cn/problems/majority-element-ii/description/) · [LeetCode #229](https://leetcode.com/problems/majority-element-ii/description/)。

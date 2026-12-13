# [2501. 数组中最长的方波 (Longest Square Streak in an Array)](https://leetcode.cn/problems/longest-square-streak-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-square-streak-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-square-streak-in-an-array/description/) | 源码：[JavaScript](./2501%20Longest%20Square%20Streak%20in%20an%20Array.js) · [Go](./2501%20Longest%20Square%20Streak%20in%20an%20Array.go) · [Rust](./2501%20Longest%20Square%20Streak%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。如果 <code>nums</code> 的子序列满足下述条件，则认为该子序列是一个 <strong>方波</strong> ：</p>

<ul>
	<li>子序列的长度至少为 <code>2</code> ，并且</li>
	<li>将子序列从小到大排序 <strong>之后</strong> ，除第一个元素外，每个元素都是前一个元素的 <strong>平方</strong> 。</li>
</ul>

<p>返回<em> </em><code>nums</code><em> </em>中 <strong>最长方波</strong> 的长度，如果不存在 <strong>方波</strong><em> </em>则返回<em> </em><code>-1</code> 。</p>

<p><strong>子序列</strong> 也是一个数组，可以由另一个数组删除一些或不删除元素且不改变剩余元素的顺序得到。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre><strong>输入：</strong>nums = [4,3,6,16,8,2]
<strong>输出：</strong>3
<strong>解释：</strong>选出子序列 [4,16,2] 。排序后，得到 [2,4,16] 。
- 4 = 2 * 2.
- 16 = 4 * 4.
因此，[4,16,2] 是一个方波.
可以证明长度为 4 的子序列都不是方波。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre><strong>输入：</strong>nums = [2,3,5,6,7]
<strong>输出：</strong>-1
<strong>解释：</strong>nums 不存在方波，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 方波要求相邻项满足后者为前者的平方。枚举全部子序列在 $n\le 10^5$ 下不可行；即便只检查有序链，若每次在数组中线性查找后继，仍会浪费有序性之外的结构。
>
> 注意到后继由 $x\mapsto x^2$ 唯一确定，只需判断平方是否仍在数组中。将 $\textit{nums}$ 放入集合后，从每个起点反复平方即可得到该链长度。平方增长极快，链长仅为 $O(\log \log M)$，故总时间可接受。长度不超过 $1$ 时按题意记为 $-1$。

我们先用哈希表记录数组中的所有元素，然后枚举数组中的每个元素作为子序列的第一个元素，将该元素不断平方，并判断平方后的结果是否在哈希表中，如果在，则将平方后的结果作为下一个元素，继续判断，直到平方后的结果不在哈希表中，此时判断子序列的长度是否大于 $1$，如果是，则更新答案。

时间复杂度 $O(n \log \log M)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $M$ 为数组 $\textit{nums}$ 中的元素的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> A square streak requires each next term to be the square of the previous one. Enumerating all subsequences is impossible at $n\le 10^5$; even walking ordered chains with a linear search for the successor wastes the unique successor structure.
>
> The next value is determined by $x\mapsto x^2$, so membership of the square is enough. After putting $\textit{nums}$ in a set, repeatedly square from each start to obtain that chain's length. Squares grow so fast that a chain is only $O(\log \log M)$ long. Lengths of at most $1$ are reported as $-1$.

We first use a hash table to record all elements in the array. Then, we enumerate each element in the array as the first element of the subsequence, square this element continuously, and check whether the squared result is in the hash table. If it is, we use the squared result as the next element and continue checking until the squared result is not in the hash table. At this point, we check whether the length of the subsequence is greater than $1$. If it is, we update the answer.

The time complexity is $O(n \log \log M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value of the elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 所有元素存入哈希集合 s"]
    A --> B["枚举数组中的每个元素作为方波起点 x"]
    B --> C{"当前值 x 是否在集合 s 中?"}
    C -->|"是"| D["链长 t 加 1，并令 x = x × x"]
    C -->|"否"| E{"链长 t 大于 1?"}
    D --> C
    E -->|"是"| F["用 t 更新最长方波长度 ans"]
    E -->|"否"| B
    F --> B
    B -->|"枚举结束"| Z(["返回最长方波长度或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2501 Longest Square Streak in an Array.js](./2501%20Longest%20Square%20Streak%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-square-streak-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSquareStreak = function (nums) {
    const s = new Set(nums);
    let ans = -1;

    for (const num of nums) {
        let x = num;
        let t = 0;

        while (s.has(x)) {
            x *= x;
            t += 1;
        }

        if (t > 1) {
            ans = Math.max(ans, t);
        }
    }

    return ans;
};
```

### Go

> 源码：[2501 Longest Square Streak in an Array.go](./2501%20Longest%20Square%20Streak%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/longest-square-streak-in-an-array/description/

func longestSquareStreak(nums []int) int {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	ans := -1
	for x := range s {
		t := 0
		for s[x] {
			x *= x
			t++
		}
		if t > 1 {
			ans = max(ans, t)
		}
	}
	return ans
}
```

### Rust

> 源码：[2501 Longest Square Streak in an Array.rs](./2501%20Longest%20Square%20Streak%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-square-streak-in-an-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_square_streak(nums: Vec<i32>) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable_by(|lhs, rhs| rhs.cmp(lhs));

        let mut lengths = HashMap::new();
        let mut result = 0_u32;

        for num in nums {
            let length = num
                .checked_mul(num)
                .and_then(|squared| lengths.get(&squared))
                .copied()
                .unwrap_or(0)
                + 1;

            lengths.insert(num, length);
            result = result.max(length);
        }

        if result < 2 { -1 } else { result as _ }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2501](https://leetcode.cn/problems/longest-square-streak-in-an-array/description/) · [LeetCode #2501](https://leetcode.com/problems/longest-square-streak-in-an-array/description/)。

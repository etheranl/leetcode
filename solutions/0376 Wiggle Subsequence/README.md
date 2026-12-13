# [376. 摆动序列 (Wiggle Subsequence)](https://leetcode.cn/problems/wiggle-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/wiggle-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/wiggle-subsequence/description/) | 源码：[JavaScript](./376%20Wiggle%20Subsequence.js) · [Go](./376%20Wiggle%20Subsequence.go) · [Rust](./376%20Wiggle%20Subsequence.rs)

## 题目描述

<p>如果连续数字之间的差严格地在正数和负数之间交替，则数字序列称为<strong> 摆动序列 。</strong>第一个差（如果存在的话）可能是正数或负数。仅有一个元素或者含两个不等元素的序列也视作摆动序列。</p>

<ul>
	<li>
	<p>例如， <code>[1, 7, 4, 9, 2, 5]</code> 是一个 <strong>摆动序列</strong> ，因为差值 <code>(6, -3, 5, -7, 3)</code> 是正负交替出现的。</p>
	</li>
	<li>相反，<code>[1, 4, 7, 2, 5]</code> 和 <code>[1, 7, 4, 5, 5]</code> 不是摆动序列，第一个序列是因为它的前两个差值都是正数，第二个序列是因为它的最后一个差值为零。</li>
</ul>

<p><strong>子序列</strong> 可以通过从原始序列中删除一些（也可以不删除）元素来获得，剩下的元素保持其原始顺序。</p>

<p>给你一个整数数组 <code>nums</code> ，返回 <code>nums</code> 中作为 <strong>摆动序列 </strong>的 <strong>最长子序列的长度</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,7,4,9,2,5]
<strong>输出：</strong>6
<strong>解释：</strong>整个序列均为摆动序列，各元素之间的差值为 (6, -3, 5, -7, 3) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,17,5,10,13,15,10,5,16,8]
<strong>输出：</strong>7
<strong>解释：</strong>这个序列包含几个长度为 7 摆动序列。
其中一个是 [1, 17, 10, 13, 10, 16, 8] ，各元素之间的差值为 (16, -7, 3, -3, 6, -8) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5,6,7,8,9]
<strong>输出：</strong>2
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 1000</code></li>
	<li><code>0 <= nums[i] <= 1000</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你能否用 <code>O(n)</code><em> </em>时间复杂度完成此题?</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 摆动子序列要求相邻差正负交替。枚举子序列过多。以某位置结尾时只需区分最后一段升或降。
>
> $f[i]$ 升结尾、 $g[i]$ 降结尾。 $\textit{nums}[j]<\textit{nums}[i]$ 则接在降段后更新 $f$；大于则接在升段后更新 $g$。答案为所有 $f,g$ 的最大。

我们定义 $f[i]$ 表示以第 $i$ 个元素结尾且最后是上升趋势的摆动序列的长度，定义 $g[i]$ 表示以第 $i$ 个元素结尾且最后是下降趋势的摆动序列的长度。初始时 $f[0] = g[0] = 1$，因为只有一个元素时，摆动序列的长度为 $1$。初始化答案为 $1$。

对于 $f[i]$，其中 $i \geq 1$，我们在 $[0, i)$ 的范围内枚举 $j$，如果 $\textit{nums}[j] < \textit{nums}[i]$，则说明 $i$ 可以接在 $j$ 的后面形成一个上升的摆动序列，此时 $f[i] = \max(f[i], g[j] + 1)$；如果 $\textit{nums}[j] > \textit{nums}[i]$，则说明 $i$ 可以接在 $j$ 的后面形成一个下降的摆动序列，此时 $g[i] = \max(g[i], f[j] + 1)$。然后我们更新答案为 $\max(f[i], g[i])$。

最后，我们返回答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A wiggle subsequence alternates up and down. Enumerating subsequences is large. At an ending index we only distinguish a last up or last down.
>
> $f[i]$ ends up, $g[i]$ ends down. A smaller $\textit{nums}[j]$ extends a down into $f$; a larger one extends an up into $g$. The answer is the max of all $f$ and $g$.

We define $f[i]$ as the length of the wiggle sequence ending at the $i$th element with an upward trend, and $g[i]$ as the length of the wiggle sequence ending at the $i$th element with a downward trend. Initially, $f[0] = g[0] = 1$ because when there is only one element, the length of the wiggle sequence is $1$. Initialize the answer as $1$.

For $f[i]$, where $i \geq 1$, we enumerate $j$ in the range $[0, i)$, if $\textit{nums}[j] < \textit{nums}[i]$, it means that $i$ can be appended after $j$ to form an upward wiggle sequence, then $f[i] = \max(f[i], g[j] + 1)$; if $\textit{nums}[j] > \textit{nums}[i]$, it means that $i$ can be appended after $j$ to form a downward wiggle sequence, then $g[i] = \max(g[i], f[j] + 1)$. Then we update the answer to $\max(f[i], g[i])$.

Finally, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化上升结尾长度 up = 1 与下降结尾长度 down = 1"]
    A --> B["从下标 1 遍历元素 nums[i]"]
    B --> C{"比较 nums[i] 与 nums[i - 1]?"}
    C -->|"大于"| D["更新 up = down + 1"]
    C -->|"小于"| E["更新 down = up + 1"]
    C -->|"相等"| F["保持 up 与 down 不变"]
    D --> B
    E --> B
    F --> B
    B --> Z(["返回 max(up, down)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[376 Wiggle Subsequence.js](./376%20Wiggle%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/wiggle-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var wiggleMaxLength = function (nums) {
  let up = 1, down = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) up = down + 1;
    else if (nums[i] < nums[i - 1]) down = up + 1;
  }
  return Math.max(up, down);
};
```

### Go

> 源码：[376 Wiggle Subsequence.go](./376%20Wiggle%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/wiggle-subsequence/description/

func wiggleMaxLength(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	g := make([]int, n)
	f[0], g[0] = 1, 1
	ans := 1
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] {
				f[i] = max(f[i], g[j]+1)
			} else if nums[j] > nums[i] {
				g[i] = max(g[i], f[j]+1)
			}
		}
		ans = max(ans, max(f[i], g[i]))
	}
	return ans
}
```

### Rust

> 源码：[376 Wiggle Subsequence.rs](./376%20Wiggle%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/wiggle-subsequence/description/

use std::cmp::Ordering;

impl Solution {
    fn increasing(mut prev: i32, nums: &mut impl Iterator<Item = i32>, result: &mut i32) {
        while let Some(num) = nums.next() {
            if num < prev {
                *result += 1;

                return Self::decreasing(num, nums, result);
            }

            prev = num;
        }
    }

    fn decreasing(mut prev: i32, nums: &mut impl Iterator<Item = i32>, result: &mut i32) {
        while let Some(num) = nums.next() {
            if num > prev {
                *result += 1;

                return Self::increasing(num, nums, result);
            }

            prev = num;
        }
    }

    pub fn wiggle_max_length(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut iter = nums.into_iter();

        if let Some(first) = iter.next() {
            loop {
                if let Some(num) = iter.next() {
                    match num.cmp(&first) {
                        Ordering::Less => {
                            result = 2;

                            Self::decreasing(num, &mut iter, &mut result);

                            break;
                        }
                        Ordering::Equal => {}
                        Ordering::Greater => {
                            result = 2;

                            Self::increasing(num, &mut iter, &mut result);

                            break;
                        }
                    }
                } else {
                    result = 1;

                    break;
                }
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
- 题目来源：[力扣中文 #376](https://leetcode.cn/problems/wiggle-subsequence/description/) · [LeetCode #376](https://leetcode.com/problems/wiggle-subsequence/description/)。

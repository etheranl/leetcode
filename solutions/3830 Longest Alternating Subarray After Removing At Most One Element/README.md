# [3830. 移除至多一个元素后的最长交替子数组 (Longest Alternating Subarray After Removing At Most One Element)](https://leetcode.cn/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/) | 源码：[JavaScript](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.js) · [Go](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.go) · [Rust](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.rs)

## 题目描述

<p>给你一个整数数组<code>nums</code>。</p>

<p>如果一个子数组<code>nums[l..r]</code>满足以下条件之一，则称其为<strong>&nbsp;交替子数组</strong>：</p>

<ul>
	<li><code>nums[l] &lt; nums[l + 1] &gt; nums[l + 2] &lt; nums[l + 3] &gt; ...</code></li>
	<li><code>nums[l] &gt; nums[l + 1] &lt; nums[l + 2] &gt; nums[l + 3] &lt; ...</code></li>
</ul>

<p>换句话说，如果我们比较子数组中的相邻元素，这些比较在<strong>严格大于</strong>和<strong>严格小于</strong>之间交替进行，则该子数组是交替的。</p>

<p>你可以从数组<code>nums</code>中<strong>最多移除一个</strong>元素。然后，你需要从<code>nums</code>中选择一个交替子数组。</p>

<p>返回一个整数，表示你可以选择的<strong>最长</strong>交替子数组的长度。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的一段元素。</p>

<p>长度为 1 的子数组被认为是交替的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择不移除任何元素。</li>
	<li>选择整个数组<code>[<u><strong>2, 1, 3, 2</strong></u>]</code>，这是交替的，因为<code>2 &gt; 1 &lt; 3 &gt; 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,1,2,3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择移除<code>nums[3]</code>，即<code>[3, 2, 1, <u><strong>2</strong></u>, 3, 2, 1]</code>，数组变为<code>[3, 2, 1, 3, 2, 1]</code>。</li>
	<li>选择子数组<code>[3, <strong><u>2, 1, 3, 2</u></strong>, 1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [100000,100000]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择不移除任何元素。</li>
	<li>选择子数组<code>[100000, <u><strong>100000</strong></u>]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前后缀分解 + 枚举

> **思考**
>
> 交替指相邻比较在 $<$ 与 $>$ 之间轮换，可删至多一个元素。 $n \le 10^5$，枚举删除位置再扫会平方。
>
> 不删除时的最长交替段可由左到右按最后一次比较方向递推。删除 $i$ 则试图把 $i$ 左段与右段在 $i-1$ 与 $i+1$ 处接上。
>
> 为此预处理以 $i$ 结尾、以 $i$ 开头的两种方向长度 $l_1,l_2,r_1,r_2$。
>
> 答案先取不删时的最大，再枚举删除点，仅当两侧比较仍交替时把对应前后缀相加。

我们用两个数组 $l_1$ 和 $l_2$ 分别表示以位置 $i$ 结尾且最后一次比较为“<”和“>”的最长交替子数组的长度。同理，我们用 $r_1$ 和 $r_2$ 分别表示以位置 $i$ 开头且第一次比较为“<”和“>”的最长交替子数组的长度。

我们可以通过一次从左到右的遍历计算出 $l_1$ 和 $l_2$，再通过一次从右到左的遍历计算出 $r_1$ 和 $r_2$。

接下来，我们初始化答案为 $\max(\max(l_1), \max(l_2))$，表示不移除任何元素的情况下的最长交替子数组长度。

然后，我们枚举要移除的元素位置 $i$，如果移除位置 $i$ 后，位置 $i-1$ 和位置 $i+1$ 仍然可以构成交替关系，那么我们可以将 $l_1[i-1]$ 和 $r_1[i+1]$（或 $l_2[i-1]$ 和 $r_2[i+1]$）相加，更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Prefix-Suffix Decomposition + Enumeration

> **Thinking**
>
> An alternating subarray switches between $<$ and $>$; we may delete at most one element. $n \le 10^5$ forbids trying every deletion.
>
> Without deletion the longest run follows from a left-to-right recurrence on the last comparison. Deleting $i$ tries to join the left run at $i-1$ with the right run at $i+1$.
>
> Precompute, for both directions, the longest alternating length ending at $i$ and starting at $i$.
>
> Take the no-deletion maximum, then try each deletion and add the matching prefix and suffix only when $\textit{nums}[i-1]$ and $\textit{nums}[i+1]$ still alternate.

We use two arrays $l_1$ and $l_2$ to represent the length of the longest alternating subarray ending at position $i$ with the last comparison being "<" and ">", respectively. Similarly, we use $r_1$ and $r_2$ to represent the length of the longest alternating subarray starting at position $i$ with the first comparison being "<" and ">", respectively.

We can compute $l_1$ and $l_2$ through a single left-to-right traversal, and then compute $r_1$ and $r_2$ through a single right-to-left traversal.

Next, we initialize the answer as $\max(\max(l_1), \max(l_2))$, which represents the length of the longest alternating subarray without removing any elements.

Then, we enumerate the position $i$ of the element to be removed. If after removing position $i$, positions $i-1$ and $i+1$ can still form an alternating relationship, we can add $l_1[i-1]$ and $r_1[i+1]$ (or $l_2[i-1]$ and $r_2[i+1]$) together to update the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["前后缀 DP 预处理以各位置结尾与开头的升降交替长度"]
    A --> B["记录不删除元素时的最长交替子数组长度 ans"]
    B --> C["枚举被移除元素的下标 i"]
    C --> D["检查 nums[i-1] 与 nums[i+1] 是否可衔接为有效交替"]
    D --> E["若可衔接则拼接对应左右长度并更新 ans"]
    E --> C
    C -->|"枚举完成"| Z(["返回最长交替长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3830 Longest Alternating Subarray After Removing At Most One Element.js](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestAlternating(nums) {
    const n = nums.length;
    const l1 = new Array(n).fill(1);
    const l2 = new Array(n).fill(1);
    const r1 = new Array(n).fill(1);
    const r2 = new Array(n).fill(1);
    let ans = 0;
    for(let i = 1; i < n; i++){
        if (nums[i - 1] < nums[i]) {
            l1[i] = l2[i - 1] + 1;
        } else if (nums[i - 1] > nums[i]) {
            l2[i] = l1[i - 1] + 1;
        }
        ans = Math.max(ans, l1[i]);
        ans = Math.max(ans, l2[i]);
    }
    for(let i = n - 2; i >= 0; i--){
        if (nums[i + 1] > nums[i]) {
            r1[i] = r2[i + 1] + 1;
        } else if (nums[i + 1] < nums[i]) {
            r2[i] = r1[i + 1] + 1;
        }
    }
    for(let i = 1; i < n - 1; i++){
        if (nums[i - 1] < nums[i + 1]) {
            ans = Math.max(ans, l2[i - 1] + r2[i + 1]);
        } else if (nums[i - 1] > nums[i + 1]) {
            ans = Math.max(ans, l1[i - 1] + r1[i + 1]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3830 Longest Alternating Subarray After Removing At Most One Element.go](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.go)

```go
// @desc see:https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/

func longestAlternating(nums []int) int {
	n := len(nums)
	l1 := make([]int, n)
	l2 := make([]int, n)
	r1 := make([]int, n)
	r2 := make([]int, n)

	for i := 0; i < n; i++ {
		l1[i] = 1
		l2[i] = 1
		r1[i] = 1
		r2[i] = 1
	}

	ans := 0

	for i := 1; i < n; i++ {
		if nums[i-1] < nums[i] {
			l1[i] = l2[i-1] + 1
		} else if nums[i-1] > nums[i] {
			l2[i] = l1[i-1] + 1
		}

		ans = max(ans, l1[i], l2[i])
	}

	for i := n - 2; i >= 0; i-- {
		if nums[i+1] > nums[i] {
			r1[i] = r2[i+1] + 1
		} else if nums[i+1] < nums[i] {
			r2[i] = r1[i+1] + 1
		}
	}

	for i := 1; i < n-1; i++ {
		if nums[i-1] < nums[i+1] {
			if l2[i-1]+r2[i+1] > ans {
				ans = l2[i-1] + r2[i+1]
			}
		} else if nums[i-1] > nums[i+1] {
			if l1[i-1]+r1[i+1] > ans {
				ans = l1[i-1] + r1[i+1]
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3830 Longest Alternating Subarray After Removing At Most One Element.rs](./3830%20Longest%20Alternating%20Subarray%20After%20Removing%20At%20Most%20One%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/

impl Solution {
    pub fn longest_alternating(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut l1 = vec![1; n];
        let mut l2 = vec![1; n];
        let mut r1 = vec![1; n];
        let mut r2 = vec![1; n];

        let mut ans = 0;

        for i in 1..n {
            if nums[i - 1] < nums[i] {
                l1[i] = l2[i - 1] + 1;
            } else if nums[i - 1] > nums[i] {
                l2[i] = l1[i - 1] + 1;
            }
            ans = ans.max(l1[i]);
            ans = ans.max(l2[i]);
        }

        for i in (0..n - 1).rev() {
            if nums[i + 1] > nums[i] {
                r1[i] = r2[i + 1] + 1;
            } else if nums[i + 1] < nums[i] {
                r2[i] = r1[i + 1] + 1;
            }
        }

        for i in 1..n - 1 {
            if nums[i - 1] < nums[i + 1] {
                ans = ans.max(l2[i - 1] + r2[i + 1]);
            } else if nums[i - 1] > nums[i + 1] {
                ans = ans.max(l1[i - 1] + r1[i + 1]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3830](https://leetcode.cn/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/) · [LeetCode #3830](https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/description/)。

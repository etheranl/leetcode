# [496. 下一个更大元素 I (Next Greater Element I)](https://leetcode.cn/problems/next-greater-element-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`哈希表`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/next-greater-element-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-greater-element-i/description/) | 源码：[JavaScript](./496%20Next%20Greater%20Element%20I.js) · [Go](./496%20Next%20Greater%20Element%20I.go) · [Rust](./496%20Next%20Greater%20Element%20I.rs)

## 题目描述

<p><code>nums1</code>&nbsp;中数字&nbsp;<code>x</code>&nbsp;的 <strong>下一个更大元素</strong> 是指&nbsp;<code>x</code>&nbsp;在&nbsp;<code>nums2</code> 中对应位置 <strong>右侧</strong> 的 <strong>第一个</strong> 比&nbsp;<code>x</code><strong>&nbsp;</strong>大的元素。</p>

<p>给你两个<strong> 没有重复元素</strong> 的数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code> ，下标从 <strong>0</strong> 开始计数，其中<code>nums1</code>&nbsp;是&nbsp;<code>nums2</code>&nbsp;的子集。</p>

<p>对于每个 <code>0 &lt;= i &lt; nums1.length</code> ，找出满足 <code>nums1[i] == nums2[j]</code> 的下标 <code>j</code> ，并且在 <code>nums2</code> 确定 <code>nums2[j]</code> 的 <strong>下一个更大元素</strong> 。如果不存在下一个更大元素，那么本次查询的答案是 <code>-1</code> 。</p>

<p>返回一个长度为&nbsp;<code>nums1.length</code> 的数组<em> </em><code>ans</code><em> </em>作为答案，满足<em> </em><code>ans[i]</code><em> </em>是如上所述的 <strong>下一个更大元素</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [4,1,2], nums2 = [1,3,4,2].
<strong>输出：</strong>[-1,3,-1]
<strong>解释：</strong>nums1 中每个值的下一个更大元素如下所述：
- 4 ，用加粗斜体标识，nums2 = [1,3,<strong>4</strong>,2]。不存在下一个更大元素，所以答案是 -1 。
- 1 ，用加粗斜体标识，nums2 = [<em><strong>1</strong></em>,3,4,2]。下一个更大元素是 3 。
- 2 ，用加粗斜体标识，nums2 = [1,3,4,<em><strong>2</strong></em>]。不存在下一个更大元素，所以答案是 -1 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,4], nums2 = [1,2,3,4].
<strong>输出：</strong>[3,-1]
<strong>解释：</strong>nums1 中每个值的下一个更大元素如下所述：
- 2 ，用加粗斜体标识，nums2 = [1,<em><strong>2</strong></em>,3,4]。下一个更大元素是 3 。
- 4 ，用加粗斜体标识，nums2 = [1,2,3,<em><strong>4</strong></em>]。不存在下一个更大元素，所以答案是 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= nums2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums1</code>和<code>nums2</code>中所有整数 <strong>互不相同</strong></li>
	<li><code>nums1</code> 中的所有整数同样出现在 <code>nums2</code> 中</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计一个时间复杂度为 <code>O(nums1.length + nums2.length)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> $\textit{nums1}$ 是 $\textit{nums2}$ 的子集，求各自在 $\textit{nums2}$ 中下一个更大元。对每个 $\textit{nums1}$ 的值在 $\textit{nums2}$ 里向右扫是 $O(nm)$。
>
> 从右向左扫 $\textit{nums2}$，维护单调递减栈：弹出所有更小的栈顶后，栈顶就是当前值的下一个更大元，记入哈希表。再按 $\textit{nums1}$ 查表。
>
> 栈里从顶到底递增（右到左扫时保持递减栈），每个元素入出栈一次。先处理 $\textit{nums2}$ 再回答 $\textit{nums1}$，避免重复扫描。

我们可以从右往左遍历数组 $\textit{nums2}$，维护一个从栈顶到栈底单调递增的栈 $\textit{stk}$，并且用哈希表 $d$ 记录每个元素的下一个更大元素。

遍历到元素 $x$ 时，如果栈不为空且栈顶元素小于 $x$，我们就不断弹出栈顶元素，直到栈为空或者栈顶元素大于等于 $x$。此时，如果栈不为空，栈顶元素就是 $x$ 的下一个更大元素，否则 $x$ 没有下一个更大元素。

最后我们遍历数组 $\textit{nums1}$，根据哈希表 $d$ 得到答案。

时间复杂度 $O(m + n)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别为数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> $\textit{nums1}$ is a subset of $\textit{nums2}$; we want each value's next greater element in $\textit{nums2}$. Scanning rightward from every $\textit{nums1}$ value is $O(nm)$.
>
> Walk $\textit{nums2}$ right to left with a decreasing stack: after popping smaller tops, the new top is the next greater value, stored in a map. Then look up $\textit{nums1}$.
>
> Each value enters and leaves the stack once. Building the map on $\textit{nums2}$ first avoids scanning it once per query.

We can traverse the array $\textit{nums2}$ from right to left, maintaining a stack $\textit{stk}$ that is monotonically increasing from top to bottom. We use a hash table $d$ to record the next greater element for each element.

When we encounter an element $x$, if the stack is not empty and the top element of the stack is less than $x$, we keep popping the top elements until the stack is empty or the top element is greater than or equal to $x$. At this point, if the stack is not empty, the top element of the stack is the next greater element for $x$. Otherwise, $x$ has no next greater element.

Finally, we traverse the array $\textit{nums1}$ and use the hash table $d$ to get the answer.

The time complexity is $O(m + n)$, and the space complexity is $O(n)$, where $m$ and $n$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入子集 nums1 与全集 nums2"]) --> A["初始化单调递减栈 stack 与哈希表 next"]
    A --> B["遍历 nums2 中的元素 num"]
    B --> C{"栈非空且栈顶小于 num?"}
    C -->|"是"| D["弹出栈顶 top 并记录 next[top] = num"]
    D --> C
    C -->|"否"| E["将 num 压入栈中并继续遍历"]
    E --> F(["按 nums1 查表 next 返回结果, 缺失则填 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[496 Next Greater Element I.js](./496%20Next%20Greater%20Element%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-greater-element-i/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const next = new Map(), stack = [];
  for (const num of nums2) {
    while (stack.length && stack[stack.length - 1] < num) next.set(stack.pop(), num);
    stack.push(num);
  }
  return nums1.map((num) => (next.has(num) ? next.get(num) : -1));
};
```

### Go

> 源码：[496 Next Greater Element I.go](./496%20Next%20Greater%20Element%20I.go)

```go
// @desc see:https://leetcode.com/problems/next-greater-element-i/description/

func nextGreaterElement(nums1 []int, nums2 []int) (ans []int) {
	stk := []int{}
	d := map[int]int{}
	for i := len(nums2) - 1; i >= 0; i-- {
		x := nums2[i]
		for len(stk) > 0 && stk[len(stk)-1] < x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			d[x] = stk[len(stk)-1]
		}
		stk = append(stk, x)
	}
	for _, x := range nums1 {
		if v, ok := d[x]; ok {
			ans = append(ans, v)
		} else {
			ans = append(ans, -1)
		}
	}
	return
}
```

### Rust

> 源码：[496 Next Greater Element I.rs](./496%20Next%20Greater%20Element%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/next-greater-element-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn next_greater_element(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let mut stk = Vec::new();
        let mut d = HashMap::new();
        for &x in nums2.iter().rev() {
            while let Some(&top) = stk.last() {
                if top <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                d.insert(x, top);
            }
            stk.push(x);
        }

        nums1
            .into_iter()
            .map(|x| *d.get(&x).unwrap_or(&-1))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #496](https://leetcode.cn/problems/next-greater-element-i/description/) · [LeetCode #496](https://leetcode.com/problems/next-greater-element-i/description/)。

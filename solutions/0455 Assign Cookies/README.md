# [455. 分发饼干 (Assign Cookies)](https://leetcode.cn/problems/assign-cookies/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/assign-cookies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/assign-cookies/description/) | 源码：[JavaScript](./455%20Assign%20Cookies.js) · [Go](./455%20Assign%20Cookies.go) · [Rust](./455%20Assign%20Cookies.rs)

## 题目描述

<p>假设你是一位很棒的家长，想要给你的孩子们一些小饼干。但是，每个孩子最多只能给一块饼干。</p>

<p>对每个孩子 <code>i</code>，都有一个胃口值&nbsp;<code>g[i]</code><sub>，</sub>这是能让孩子们满足胃口的饼干的最小尺寸；并且每块饼干 <code>j</code>，都有一个尺寸 <code>s[j]</code><sub>&nbsp;</sub>。如果 <code>s[j]&nbsp;&gt;= g[i]</code>，我们可以将这个饼干 <code>j</code> 分配给孩子 <code>i</code> ，这个孩子会得到满足。你的目标是满足尽可能多的孩子，并输出这个最大数值。</p>
&nbsp;

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> g = [1,2,3], s = [1,1]
<strong>输出:</strong> 1
<strong>解释:</strong> 
你有三个孩子和两块小饼干，3 个孩子的胃口值分别是：1,2,3。
虽然你有两块小饼干，由于他们的尺寸都是 1，你只能让胃口值是 1 的孩子满足。
所以你应该输出 1。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> g = [1,2], s = [1,2,3]
<strong>输出:</strong> 2
<strong>解释:</strong> 
你有两个孩子和三块小饼干，2 个孩子的胃口值分别是 1,2。
你拥有的饼干数量和尺寸都足以让所有孩子满足。
所以你应该输出 2。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= g.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= g[i], s[j] &lt;=&nbsp;2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/maximum-matching-of-players-with-trainers/">2410. 运动员和训练师的最大匹配数</a>&nbsp;题相同。</p>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 一块饼干最多满足一个孩子，希望满足人数最多。应把小饼干留给胃口小的孩子，否则大饼干被小胃口浪费。
>
> 两数组排序后，指针扫饼干：太小就换下一块，够大则同时前进。饼干用尽则返回已满足人数。
>
> 排序后双指针保证每块饼干都尽量分给当前最容易满足的孩子。

根据题目描述，我们应该优先将饼干分配给胃口值小的孩子，这样可以尽可能满足更多的孩子。

因此，我们首先对两个数组进行排序，然后用两个指针 $i$ 和 $j$ 分别指向数组 $g$ 和 $s$ 的头部，每次比较 $g[i]$ 和 $s[j]$ 的大小：

- 如果 $s[j] \lt g[i]$，说明当前饼干 $s[j]$ 无法满足当前孩子 $g[i]$，我们应该将尺寸更大的饼干分配给当前孩子，因此 $j$ 应该右移一位；如果 $j$ 越界，说明无法满足当前孩子，此时成功分配的孩子数量为 $i$，直接返回即可；
- 如果 $s[j] \ge g[i]$，说明当前饼干 $s[j]$ 可以满足当前孩子 $g[i]$，我们将当前饼干分配给当前孩子，因此 $i$ 和 $j$ 都应该右移一位。

如果遍历完数组 $g$，则说明所有孩子都已经分配到饼干，则返回孩子总数即可。

时间复杂度 $O(m \log m + n \log n)$，空间复杂度 $O(\log m + \log n)$。其中 $m$ 和 $n$ 分别为数组 $g$ 和 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> Each cookie feeds at most one child; we want as many content children as possible. Small cookies should go to small appetites, otherwise a large cookie is wasted.
>
> Sort both arrays. A cookie pointer skips sizes that are too small and advances together with the child when the size is enough. Exhausting the cookies returns how many children were fed.
>
> After sorting, the two pointers always try the current cookie on the easiest remaining child.

According to the problem description, we should prioritize giving cookies to children with smaller appetites, so as to satisfy as many children as possible.

Therefore, we first sort the two arrays, and then use two pointers $i$ and $j$ to point to the head of arrays $g$ and $s$ respectively. Each time we compare the size of $g[i]$ and $s[j]$:

- If $s[j] < g[i]$, it means that the current cookie $s[j]$ cannot satisfy the current child $g[i]$. We should allocate a larger cookie to the current child, so $j$ should move to the right by one. If $j$ goes out of bounds, it means that the current child cannot be satisfied. At this time, the number of successfully allocated children is $i$, and we can return directly.
- If $s[j] \ge g[i]$, it means that the current cookie $s[j]$ can satisfy the current child $g[i]$. We allocate the current cookie to the current child, so both $i$ and $j$ should move to the right by one.

If we have traversed the array $g$, it means that all children have been allocated cookies, and we can return the total number of children.

The time complexity is $O(m \log m + n \log n)$, and the space complexity is $O(\log m + \log n)$, where $m$ and $n$ are the lengths of arrays $g$ and $s$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入胃口数组 g 与饼干尺寸数组 s"]) --> A["将 g 和 s 分别升序排序"]
    A --> B["初始化满足孩子指针 child = 0"]
    B --> C["遍历饼干 s[i] 且确保 child 小于 g.length"]
    C --> D{"s[i] ≥ g[child]?"}
    D -->|"是"| E["将当前饼干分给孩子 child 加 1"]
    D -->|"否"| F["当前饼干太小换下一块"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回满足的孩子数 child"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[455 Assign Cookies.js](./455%20Assign%20Cookies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/assign-cookies/description/
 */

/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function (g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let child = 0;
  for (let i = 0; i < s.length && child < g.length; i++) if (s[i] >= g[child]) child++;
  return child;
};
```

### Go

> 源码：[455 Assign Cookies.go](./455%20Assign%20Cookies.go)

```go
// @desc see:https://leetcode.com/problems/assign-cookies/description/

func findContentChildren(g []int, s []int) int {
	sort.Ints(g)
	sort.Ints(s)
	j := 0
	for i, x := range g {
		for j < len(s) && s[j] < x {
			j++
		}
		if j >= len(s) {
			return i
		}
		j++
	}
	return len(g)
}
```

### Rust

> 源码：[455 Assign Cookies.rs](./455%20Assign%20Cookies.rs)

```rust
// @desc see:https://leetcode.com/problems/assign-cookies/description/

impl Solution {
    pub fn find_content_children(g: Vec<i32>, s: Vec<i32>) -> i32 {
        let (mut g, mut s) = (g, s);

        g.sort_unstable();
        s.sort_unstable();

        let mut s = s.into_iter();
        let mut result = 0;

        for greed in g {
            loop {
                if let Some(size) = s.next() {
                    if greed <= size {
                        result += 1;

                        break;
                    }
                } else {
                    return result;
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
- 题目来源：[力扣中文 #455](https://leetcode.cn/problems/assign-cookies/description/) · [LeetCode #455](https://leetcode.com/problems/assign-cookies/description/)。

# [4103. 按类型和颜色删除元素 (Remove Elements by Type and Color)](https://leetcode.cn/problems/remove-elements-by-type-and-color/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-elements-by-type-and-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-elements-by-type-and-color/description/) | 源码：[JavaScript](./4103%20Remove%20Elements%20by%20Type%20and%20Color.js) · [Go](./4103%20Remove%20Elements%20by%20Type%20and%20Color.go) · [Rust](./4103%20Remove%20Elements%20by%20Type%20and%20Color.rs)

## 题目描述

<p>给你三个整数数组 <code>types</code>、<code>colors</code> 和 <code>groupSize</code>，其中 <code>types</code> 和 <code>colors</code> 的长度为 <code>n</code>，<code>groupSize</code> 的长度为 <code>m</code>。</p>

<ul>
	<li><code>types[i]</code> 表示下标 <code>i</code> 处元素的类型。</li>
	<li><code>colors[i]</code> 表示下标 <code>i</code> 处元素的颜色。</li>
	<li><code>groupSize[t]</code> 表示类型为 <code>t</code> 的删除组需要的元素数量。</li>
</ul>

<p>在一次操作中，如果 <strong>恰好</strong>&nbsp;<code>groupSize[t]</code> 个&nbsp;<strong>连续&nbsp;</strong>元素都具有类型 <code>t</code> 且颜色&nbsp;<strong>相同&nbsp;</strong>，你可以将它们移除。</p>

<p>在每次移除后，剩余的元素会重新&nbsp;<strong>相邻&nbsp;</strong>，同时保持它们的相对顺序。</p>

<p>如果可以通过一系列有效操作移除所有元素，返回 <code>true</code>。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [0,1,1,0], colors = [5,3,3,5] , groupSize = [2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>首先，移除下标 1 和 2 处的连续元素。这两个元素的类型均为 1，颜色均为 3，且组大小等于 <code>groupSize[1] = 2</code>。</li>
	<li>剩余的序列为：<code>types = [0, 0]</code>，<code>colors = [5, 5]</code></li>
	<li>现在移除剩下的两个元素。它们的类型为 0，颜色为 5，且组大小等于 <code>groupSize[0] = 2</code>。</li>
	<li>所有元素已被移除，因此答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [0,1,0], colors = [9,9,9], groupSize = [3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>无法执行任何有效操作，因为没有一个连续组满足其所需的大小。</li>
	<li>因此，无法移除所有元素，所以答案是 <code>false</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [2,0,1,2], colors = [7,5,4,7], groupSize = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除下标 2 处的元素。它的类型为 1，颜色为 4，并形成一个大小为 <code>groupSize[1] = 1</code> 的连续组。</li>
	<li>剩余的序列为：<code>types = [2, 0, 2]</code>，<code>colors = [7, 5, 7]</code>。</li>
	<li>无法再执行进一步的操作，因此答案是 <code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == types.length == colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == groupSize.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= types[i] &lt;= m - 1</code></li>
	<li><code>1 &lt;= colors[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= groupSize[t] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：栈模拟

> **思考**
>
> 每次删除恰好 $\textit{groupSize}[t]$ 个连续且同类型同颜色的元素，删除后左右两端重新相邻。这种消消乐规则满足**合流性**：若两个可删区间重叠，它们必然属于同一段连续相同的 $(t, c)$，无论先删哪段，剩余长度都减少 $\textit{groupSize}[t]$；若不重叠，则先后顺序互不影响。因此任意消除顺序最终都会到达唯一的最简形态，贪心从左到右一凑齐就立刻删除一定是最优的。
>
> 用栈把连续相同的 $(\textit{type}, \textit{color})$ 压缩成「代表下标 + 连续计数」：一旦栈顶计数达到对应的 $\textit{groupSize}[t]$ 就立即弹出，使前后元素自然拼接。

使用两个并行数组 $\textit{stkIdx}$ 和 $\textit{stkCnt}$ 模拟栈，分别记录当前尚未消除的各段连续相同元素的代表下标与当前累计长度。

从左到右遍历 $i = 0, 1, \ldots, n - 1$，令 $t = \textit{types}[i]$、$c = \textit{colors}[i]$：

1. 若栈非空，且栈顶代表元素的类型与颜色均与当前元素相同（$\textit{types}[\textit{stkIdx}[\text{top}]] = t$ 且 $\textit{colors}[\textit{stkIdx}[\text{top}]] = c$），则将栈顶计数 $\textit{stkCnt}[\text{top}]$ 加 $1$；若恰好等于 $\textit{groupSize}[t]$，则弹出栈顶（同时从 $\textit{stkIdx}$ 和 $\textit{stkCnt}$ 弹出）。
2. 否则，当前元素无法与栈顶合并：若 $\textit{groupSize}[t] = 1$，该元素自身就能立即消除，无需入栈；仅当 $\textit{groupSize}[t] > 1$ 时，将 $i$ 与计数 $1$ 分别压入 $\textit{stkIdx}$ 和 $\textit{stkCnt}$。

遍历结束后，当且仅当栈为空（$\textit{stkIdx}.\text{length} = 0$）时所有元素均被成功删除，返回该布尔值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{types}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack Simulation

> **Thinking**
>
> Each operation removes exactly $\textit{groupSize}[t]$ consecutive elements of the same type and color, after which the left and right neighbors become adjacent. This deletion rule satisfies **confluence**: if two deletable intervals overlap, they must belong to the same contiguous run of identical $(t, c)$, and deleting either one reduces the run length by $\textit{groupSize}[t]$; if they are disjoint, their deletion order does not affect each other. Thus every elimination sequence reaches the exact same unique minimal state, so greedily removing from left to right as soon as a group is complete is guaranteed to be optimal.
>
> Use a stack to compress consecutive identical $(\textit{type}, \textit{color})$ pairs into "representative index + consecutive count": as soon as the count at the top of the stack reaches $\textit{groupSize}[t]$, pop it immediately so adjacent elements merge naturally.

Use two parallel arrays $\textit{stkIdx}$ and $\textit{stkCnt}$ to simulate the stack, recording the representative index and current accumulated length of each un-eliminated run of identical elements.

Traverse $i = 0, 1, \ldots, n - 1$ from left to right, setting $t = \textit{types}[i]$ and $c = \textit{colors}[i]$:

1. If the stack is non-empty and the representative element at the top shares the same type and color as the current element ($\textit{types}[\textit{stkIdx}[\text{top}]] = t$ and $\textit{colors}[\textit{stkIdx}[\text{top}]] = c$), increment the top count $\textit{stkCnt}[\text{top}]$ by $1$; if it reaches $\textit{groupSize}[t]$, pop the top entry from both $\textit{stkIdx}$ and $\textit{stkCnt}$.
2. Otherwise, the current element cannot merge with the stack top: if $\textit{groupSize}[t] = 1$, this element can eliminate itself immediately without being pushed; only when $\textit{groupSize}[t] > 1$, push $i$ and count $1$ onto $\textit{stkIdx}$ and $\textit{stkCnt}$, respectively.

After the traversal ends, all elements were successfully removed if and only if the stack is empty ($\textit{stkIdx}.\text{length} = 0$); return that boolean value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{types}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 types、colors 与 groupSize"]) --> A["初始化压缩栈 stkIdx 与计数栈 stkCnt"]
    A --> B["遍历元素 i 获取 (t, c)"]
    B --> C{"栈顶与 (t, c) 相同?"}
    C -->|"是"| D["栈顶计数 stkCnt 顶加 1"]
    C -->|"否"| E["压入新记录 (t, c) 与计数 1"]
    D --> F{"栈顶计数等于 groupSize[t]?"}
    E --> F
    F -->|"是"| G["弹出栈顶消除该组"]
    F -->|"否"| B
    G --> B
    B -->|"全部处理完"| Z(["返回栈是否为空"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4103 Remove Elements by Type and Color.js](./4103%20Remove%20Elements%20by%20Type%20and%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-elements-by-type-and-color/description/
 */

/**
 * @param {number[]} types
 * @param {number[]} colors
 * @param {number[]} groupSize
 * @return {boolean}
 */
var canRemoveAll = function(types, colors, groupSize) {
  const n = types.length;
  const stkIdx = [];
  const stkCnt = [];
  for (let i = 0; i < n; i++) {
    const t = types[i], c = colors[i];
    const len = stkIdx.length;
    if (len > 0 && types[stkIdx[len - 1]] === t && colors[stkIdx[len - 1]] === c) {
      if (++stkCnt[len - 1] === groupSize[t]) {
        stkIdx.pop();
        stkCnt.pop();
      }
    } else if (groupSize[t] > 1) {
      stkIdx.push(i);
      stkCnt.push(1);
    }
  }
  return stkIdx.length === 0;
};
```

### Go

> 源码：[4103 Remove Elements by Type and Color.go](./4103%20Remove%20Elements%20by%20Type%20and%20Color.go)

```go
// @desc see:https://leetcode.com/problems/remove-elements-by-type-and-color/description/

func canRemoveAll(types, colors, groupSize []int) bool {
	type tuple struct{ tp, color, cnt int }
	st := []tuple{}
	for i, tp := range types {
		color := colors[i]
		if len(st) > 0 && tp == st[len(st)-1].tp && color == st[len(st)-1].color {
			st[len(st)-1].cnt++
		} else {
			st = append(st, tuple{tp, color, 1})
		}
		// 只要发现满足要求的连续元素，就立刻移除
		if groupSize[st[len(st)-1].tp] == st[len(st)-1].cnt {
			st = st[:len(st)-1]
		}
	}
	return len(st) == 0
}
```

### Rust

> 源码：[4103 Remove Elements by Type and Color.rs](./4103%20Remove%20Elements%20by%20Type%20and%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-elements-by-type-and-color/description/

impl Solution {
    pub fn can_remove_all(types: Vec<i32>, colors: Vec<i32>, group_size: Vec<i32>) -> bool {
        let mut stack = Vec::<(i32, i32, i32)>::new();

        types.into_iter().zip(colors).for_each(|(r#type, color)| {
            let group_size = group_size[r#type.cast_unsigned() as usize];

            if group_size != 1 {
                if let Some(top) = stack.last_mut().filter(|top| top.0 == r#type && top.1 == color) {
                    top.2 += 1;

                    if top.2 == group_size {
                        stack.pop();
                    }
                } else {
                    stack.push((r#type, color, 1));
                }
            }
        });

        stack.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4103](https://leetcode.cn/problems/remove-elements-by-type-and-color/description/) · [LeetCode #4103](https://leetcode.com/problems/remove-elements-by-type-and-color/description/)。

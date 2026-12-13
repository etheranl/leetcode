# [1562. 查找大小为 M 的最新分组 (Find Latest Group of Size M)](https://leetcode.cn/problems/find-latest-group-of-size-m/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-latest-group-of-size-m/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-latest-group-of-size-m/description/) | 源码：[JavaScript](./1562%20Find%20Latest%20Group%20of%20Size%20M.js) · [Go](./1562%20Find%20Latest%20Group%20of%20Size%20M.go) · [Rust](./1562%20Find%20Latest%20Group%20of%20Size%20M.rs)

## 题目描述

<p>给你一个数组 <code>arr</code> ，该数组表示一个从 <code>1</code> 到 <code>n</code> 的数字排列。有一个长度为 <code>n</code> 的二进制字符串，该字符串上的所有位最初都设置为 <code>0</code> 。</p>

<p>在从 <code>1</code> 到 <code>n</code> 的每个步骤 <code>i</code> 中（假设二进制字符串和 <code>arr</code> 都是从 <code>1</code> 开始索引的情况下），二进制字符串上位于位置 <code>arr[i]</code> 的位将会设为 <code>1</code> 。</p>

<p>给你一个整数 <code>m</code> ，请你找出二进制字符串上存在长度为 <code>m</code> 的一组 <code>1</code> 的最后步骤。一组 <code>1</code> 是一个连续的、由 <code>1</code> 组成的子串，且左右两边不再有可以延伸的 <code>1</code> 。</p>

<p>返回存在长度 <strong>恰好</strong> 为 <code>m</code> 的 <strong>一组 <code>1</code>&nbsp;</strong> 的最后步骤。如果不存在这样的步骤，请返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [3,5,1,2,4], m = 1
<strong>输出：</strong>4
<strong>解释：
</strong>步骤 1：&quot;00<strong>1</strong>00&quot;，由 1 构成的组：[&quot;1&quot;]
步骤 2：&quot;0010<strong>1</strong>&quot;，由 1 构成的组：[&quot;1&quot;, &quot;1&quot;]
步骤 3：&quot;<strong>1</strong>0101&quot;，由 1 构成的组：[&quot;1&quot;, &quot;1&quot;, &quot;1&quot;]
步骤 4：&quot;1<strong>1</strong>101&quot;，由 1 构成的组：[&quot;111&quot;, &quot;1&quot;]
步骤 5：&quot;111<strong>1</strong>1&quot;，由 1 构成的组：[&quot;11111&quot;]
存在长度为 1 的一组 1 的最后步骤是步骤 4 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [3,1,5,4,2], m = 2
<strong>输出：</strong>-1
<strong>解释：
</strong>步骤 1：&quot;00<strong>1</strong>00&quot;，由 1 构成的组：[&quot;1&quot;]
步骤 2：&quot;<strong>1</strong>0100&quot;，由 1 构成的组：[&quot;1&quot;, &quot;1&quot;]
步骤 3：&quot;1010<strong>1</strong>&quot;，由 1 构成的组：[&quot;1&quot;, &quot;1&quot;, &quot;1&quot;]
步骤 4：&quot;101<strong>1</strong>1&quot;，由 1 构成的组：[&quot;1&quot;, &quot;111&quot;]
步骤 5：&quot;1<strong>1</strong>111&quot;，由 1 构成的组：[&quot;11111&quot;]
不管是哪一步骤都无法形成长度为 2 的一组 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [1], m = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [2,1], m = 2
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == arr.length</code></li>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= n</code></li>
	<li><code>arr</code> 中的所有整数 <strong>互不相同</strong></li>
	<li><code>1 &lt;= m&nbsp;&lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 按 $\textit{arr}$ 的顺序把 $0$ 变成 $1$，求最后一次出现长度为 $m$ 的连续 $1$ 段的时刻。 $n\le 10^5$，每步重建全串不可行。 $m=n$ 时整段一次填满，答案为 $n$。
>
> 并查集维护当前 $1$ 连通块的大小。新点与左或右已填邻居合并前，若邻居块长度恰为 $m$，则该时刻仍有一段长度为 $m$（即将被合并破坏），记下步骤。合并后更新块大小。

正向遍历 $\textit{arr}$，利用并查集动态维护每组 $1$ 的长度。

时间复杂度 $O(n \log n)$。

相似题目：

- [2334. 元素值大于变化阈值的子数组](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2334.Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Zeros flip to ones in the order of $\textit{arr}$; we want the last time a contiguous block of length $m$ exists. $n\le 10^5$, so rebuilding the string each step is impossible. If $m=n$ the whole array fills at step $n$.
>
> A disjoint-set forest stores the size of each ones-component. Before a new index merges with a filled neighbor, if that neighbor's component has size exactly $m$, the group still exists at this step and we record it. Then union and update the size.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 arr 与长度 m"]) --> A{"m 等于数组长度 n?"}
    A -->|"是"| B(["整段一次填满，返回 n"])
    A -->|"否"| C["初始化并查集与块大小 size，ans = -1"]
    C --> D["按顺序将位置 x 变为 1"]
    D --> E["合并前若左右已填邻居块长度为 m，记录当前步骤到 ans"]
    E --> F["合并 x 与左右已填邻居并更新块大小"]
    F -->|"继续下一步"| D
    D -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1562 Find Latest Group of Size M.js](./1562%20Find%20Latest%20Group%20of%20Size%20M.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-latest-group-of-size-m/description/
 */

/**
 * @param {number[]} arr
 * @param {number} m
 * @return {number}
 */
const findLatestStep = function (arr, m) {
    function find(x) {
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    }

    function union(a, b) {
        const pa = find(a);
        const pb = find(b);
        if (pa === pb) {
            return;
        }
        p[pa] = pb;
        size[pb] += size[pa];
    }

    const n = arr.length;
    if (m === n) {
        return n;
    }
    const vis = Array(n).fill(false);
    const p = Array.from({ length: n }, (_, i) => i);
    const size = Array(n).fill(1);
    let ans = -1;
    for (let i = 0; i < n; ++i) {
        const v = arr[i] - 1;
        if (v > 0 && vis[v - 1]) {
            if (size[find(v - 1)] === m) {
                ans = i;
            }
            union(v, v - 1);
        }
        if (v < n - 1 && vis[v + 1]) {
            if (size[find(v + 1)] === m) {
                ans = i;
            }
            union(v, v + 1);
        }
        vis[v] = true;
    }
    return ans;
};
```

### Go

> 源码：[1562 Find Latest Group of Size M.go](./1562%20Find%20Latest%20Group%20of%20Size%20M.go)

```go
// @desc see:https://leetcode.com/problems/find-latest-group-of-size-m/description/

func findLatestStep(arr []int, m int) int {
	n := len(arr)
	if m == n {
		return n
	}
	p := make([]int, n)
	size := make([]int, n)
	vis := make([]bool, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	union := func(a, b int) {
		pa, pb := find(a), find(b)
		if pa == pb {
			return
		}
		p[pa] = pb
		size[pb] += size[pa]
	}

	ans := -1
	for i, v := range arr {
		v--
		if v > 0 && vis[v-1] {
			if size[find(v-1)] == m {
				ans = i
			}
			union(v, v-1)
		}
		if v < n-1 && vis[v+1] {
			if size[find(v+1)] == m {
				ans = i
			}
			union(v, v+1)
		}
		vis[v] = true
	}
	return ans
}
```

### Rust

> 源码：[1562 Find Latest Group of Size M.rs](./1562%20Find%20Latest%20Group%20of%20Size%20M.rs)

```rust
// @desc see:https://leetcode.com/problems/find-latest-group-of-size-m/description/

impl Solution {
    pub fn find_latest_step(arr: Vec<i32>, m: i32) -> i32 {
        let n = arr.len();
        let m = m.cast_unsigned();

        if n == m as usize {
            m as _
        } else {
            let mut lengths = vec![0; n].into_boxed_slice();
            let lengths = lengths.as_mut();
            let mut result = -1;

            for (step, i) in (0..).zip(arr) {
                let i = i.cast_unsigned() as usize - 1;
                let left_length = lengths.get(i.wrapping_sub(1)).copied().unwrap_or(0);
                let right_length = lengths.get(i + 1).copied().unwrap_or(0);

                if left_length == m || right_length == m {
                    result = step;
                }

                let new_length = left_length + right_length + 1;

                lengths[i - left_length as usize] = new_length;
                lengths[i + right_length as usize] = new_length;
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1562](https://leetcode.cn/problems/find-latest-group-of-size-m/description/) · [LeetCode #1562](https://leetcode.com/problems/find-latest-group-of-size-m/description/)。

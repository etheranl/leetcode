# [3694. 删除子字符串后不同的终点 (Distinct Points Reachable After Substring Removal)](https://leetcode.cn/problems/distinct-points-reachable-after-substring-removal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-points-reachable-after-substring-removal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/description/) | 源码：[JavaScript](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.js) · [Go](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.go) · [Rust](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.rs)

## 题目描述

<p>给你一个由字符 <code>'U'</code>、<code>'D'</code>、<code>'L'</code> 和 <code>'R'</code> 组成的字符串 <code>s</code>，表示在无限的二维笛卡尔网格上的移动。</p>

<ul>
	<li><code>'U'</code>: 从 <code>(x, y)</code> 移动到 <code>(x, y + 1)</code>。</li>
	<li><code>'D'</code>: 从 <code>(x, y)</code> 移动到 <code>(x, y - 1)</code>。</li>
	<li><code>'L'</code>: 从 <code>(x, y)</code> 移动到 <code>(x - 1, y)</code>。</li>
	<li><code>'R'</code>: 从 <code>(x, y)</code> 移动到 <code>(x + 1, y)</code>。</li>
</ul>

<p>你还得到了一个正整数 <code>k</code>。</p>

<p>你 <strong>必须</strong>&nbsp;选择并移除 <strong>恰好一个</strong> 长度为 <code>k</code> 的连续子字符串 <code>s</code>。然后，从坐标 <code>(0, 0)</code> 开始，按顺序执行剩余的移动。</p>

<p>返回可到达的 <strong>不同</strong>&nbsp;最终坐标的数量。</p>

<p>&nbsp;</p>

<p><strong><strong class="example">示例 1:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "LUL", k = 1</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>移除长度为 1 的子字符串后，<code>s</code> 可以是 <code>"UL"</code>、<code>"LL"</code> 或 <code>"LU"</code>。执行这些移动后，最终坐标将分别是 <code>(-1, 1)</code>、<code>(-2, 0)</code> 和 <code>(-1, 1)</code>。有两个不同的点 <code>(-1, 1)</code> 和 <code>(-2, 0)</code>，因此答案是 2。</p>
</div>

<p><strong><strong class="example">示例 2:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "UDLR", k = 4</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>移除长度为 4 的子字符串后，<code>s</code> 只能是空字符串。最终坐标将是 <code>(0, 0)</code>。只有一个不同的点 <code>(0, 0)</code>，因此答案是 1。</p>
</div>

<p><strong><strong class="example">示例 3:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "UU", k = 1</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>移除长度为 1 的子字符串后，<code>s</code> 变为 <code>"U"</code>，它总是以 <code>(0, 1)</code> 结束，因此只有一个不同的最终坐标。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含 <code>'U'</code>、<code>'D'</code>、<code>'L'</code> 和 <code>'R'</code>。</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 删去长为 $k$ 的一段后，终点等于全程位移减去该段位移。枚举删除区间并模拟剩余路径为平方级。
>
> 前缀记录每步后的 $(x,y)$。删 $[i-k,i)$ 后终点为 $(f[n]-(f[i]-f[i-k]),\,g[n]-(g[i]-g[i-k]))$。
>
> 把这些坐标放入集合，集合大小即为不同终点个数。每个起点 $O(1)$。

我们可以使用前缀和数组来记录每一步移动后的位置变化。 具体地，我们使用两个前缀和数组 $f$ 和 $g$ 分别记录每一步移动后在 $x$ 轴和 $y$ 轴上的位置变化。

初始化 $f[0] = 0$ 和 $g[0] = 0$，表示初始位置为 $(0, 0)$。然后，我们遍历字符串 $s$，对于每个字符：

- 如果字符为 'U'，则 $g[i] = g[i-1] + 1$。
- 如果字符为 'D'，则 $g[i] = g[i-1] - 1$。
- 如果字符为 'L'，则 $f[i] = f[i-1] - 1$。
- 如果字符为 'R'，则 $f[i] = f[i-1] + 1$。

接下来，我们使用一个哈希集合来存储不同的最终坐标。对于每个可能的子字符串移除位置 $i$（从 $k$ 到 $n$），我们计算移除子字符串后的最终坐标 $(a, b)$，其中 $a = f[n] - (f[i] - f[i-k])$，而 $b = g[n] - (g[i] - g[i-k])$。将坐标 $(a, b)$ 添加到哈希集合中。

最后，哈希集合的大小即为不同最终坐标的数量。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> After deleting a length-$k$ segment, the endpoint is the full displacement minus that segment's displacement. Resimulating the remainder for every cut is quadratic.
>
> Prefix arrays store $(x,y)$ after each step. Deleting $[i-k,i)$ lands at $(f[n]-(f[i]-f[i-k]),\,g[n]-(g[i]-g[i-k]))$.
>
> Insert those points into a set; its size is the number of distinct endpoints. Each cut is $O(1)$.

We can use prefix sum arrays to track position changes after each move. Specifically, we use two prefix sum arrays $f$ and $g$ to record the position changes on the $x$-axis and $y$-axis respectively after each move.

Initialize $f[0] = 0$ and $g[0] = 0$, representing the initial position at $(0, 0)$. Then, we iterate through the string $s$, and for each character:

- If the character is 'U', then $g[i] = g[i-1] + 1$.
- If the character is 'D', then $g[i] = g[i-1] - 1$.
- If the character is 'L', then $f[i] = f[i-1] - 1$.
- If the character is 'R', then $f[i] = f[i-1] + 1$.

Next, we use a hash set to store the distinct final coordinates. For each possible substring removal position $i$ (from $k$ to $n$), we calculate the final coordinates $(a, b)$ after removing the substring, where $a = f[n] - (f[i] - f[i-k])$ and $b = g[n] - (g[i] - g[i-k])$. Add the coordinates $(a, b)$ to the hash set.

Finally, the size of the hash set is the number of distinct final coordinates.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动序列 s 与删除长度 k"]) --> A["构建 x 轴前缀和 f 与 y 轴前缀和 g"]
    A --> B["枚举删除窗口 [i - k, i), i ∈ [k, n]"]
    B --> C["计算剩余位移 (f[n]-(f[i]-f[i-k]), g[n]-(g[i]-g[i-k]))"]
    C --> D["将终点坐标编码存入哈希集合"]
    D --> E{"所有窗口枚举完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回集合大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3694 Distinct Points Reachable After Substring Removal.js](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function distinctPoints(s, k) {
    const n = s.length;
    const f = new Array(n + 1).fill(0);
    const g = new Array(n + 1).fill(0);
    let x = 0, y = 0;
    for(let i = 1; i <= n; ++i){
        const c = s[i - 1];
        if (c === 'U') ++y;
        else if (c === 'D') --y;
        else if (c === 'L') --x;
        else ++x;
        f[i] = x;
        g[i] = y;
    }
    const st = new Set();
    for(let i = k; i <= n; ++i){
        const a = f[n] - (f[i] - f[i - k]);
        const b = g[n] - (g[i] - g[i - k]);
        st.add(a * n + b);
    }
    return st.size;
}
```

### Go

> 源码：[3694 Distinct Points Reachable After Substring Removal.go](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.go)

```go
// @desc see:https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/description/

func distinctPoints(s string, k int) int {
	n := len(s)
	f := make([]int, n+1)
	g := make([]int, n+1)
	x, y := 0, 0
	for i := 1; i <= n; i++ {
		c := s[i-1]
		if c == 'U' {
			y++
		} else if c == 'D' {
			y--
		} else if c == 'L' {
			x--
		} else {
			x++
		}
		f[i] = x
		g[i] = y
	}
	st := make(map[int64]struct{})
	for i := k; i <= n; i++ {
		a := f[n] - (f[i] - f[i-k])
		b := g[n] - (g[i] - g[i-k])
		key := int64(a)*int64(n) + int64(b)
		st[key] = struct{}{}
	}
	return len(st)
}
```

### Rust

> 源码：[3694 Distinct Points Reachable After Substring Removal.rs](./3694%20Distinct%20Points%20Reachable%20After%20Substring%20Removal.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/description/

use std::collections::HashSet;

impl Solution {
    pub fn distinct_points(s: String, k: i32) -> i32 {
        let n = s.len();
        let mut f = vec![0; n + 1];
        let mut g = vec![0; n + 1];
        let mut x = 0;
        let mut y = 0;
        let bytes = s.as_bytes();
        for i in 1..=n {
            match bytes[i - 1] as char {
                'U' => y += 1,
                'D' => y -= 1,
                'L' => x -= 1,
                _ => x += 1,
            }
            f[i] = x;
            g[i] = y;
        }
        let mut st = HashSet::new();
        let k = k as usize;
        for i in k..=n {
            let a = f[n] - (f[i] - f[i - k]);
            let b = g[n] - (g[i] - g[i - k]);
            st.insert((a as i64) * (n as i64) + (b as i64));
        }
        st.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3694](https://leetcode.cn/problems/distinct-points-reachable-after-substring-removal/description/) · [LeetCode #3694](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/description/)。

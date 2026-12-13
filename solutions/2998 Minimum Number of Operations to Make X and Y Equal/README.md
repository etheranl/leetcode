# [2998. 使 X 和 Y 相等的最少操作次数 (Minimum Number of Operations to Make X and Y Equal)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`记忆化`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/) | 源码：[JavaScript](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.js) · [Go](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.go) · [Rust](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.rs)

## 题目描述

<p>给你两个正整数&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;。</p>

<p>一次操作中，你可以执行以下四种操作之一：</p>

<ol>
	<li>如果 <code>x</code>&nbsp;是 <code>11</code>&nbsp;的倍数，将&nbsp;<code>x</code>&nbsp;除以&nbsp;<code>11</code>&nbsp;。</li>
	<li>如果 <code>x</code>&nbsp;是 <code>5</code>&nbsp;的倍数，将 <code>x</code>&nbsp;除以 <code>5</code>&nbsp;。</li>
	<li>将&nbsp;<code>x</code> 减&nbsp;<code>1</code>&nbsp;。</li>
	<li>将&nbsp;<code>x</code>&nbsp;加&nbsp;<code>1</code>&nbsp;。</li>
</ol>

<p>请你返回让 <code>x</code>&nbsp;和 <code>y</code>&nbsp;相等的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>x = 26, y = 1
<b>输出：</b>3
<b>解释</b><strong>：</strong>我们可以通过以下操作将 26 变为 1 ：
1. 将 x 减 1
2. 将 x 除以 5
3. 将 x 除以 5
将 26 变为 1 最少需要 3 次操作。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>x = 54, y = 2
<b>输出：</b>4
<b>解释：</b>我们可以通过以下操作将 54 变为 2 ：
1. 将 x 加 1
2. 将 x 除以 11
3. 将 x 除以 5
4. 将 x 加 1
将 54 变为 2 最少需要 4 次操作。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>x = 25, y = 30
<b>输出：</b>5
<b>解释：</b>我们可以通过以下操作将 25 变为 30 ：
1. 将 x 加 1
2. 将 x 加 1
3. 将 x 加 1
4. 将 x 加 1
5. 将 x 加 1
将 25 变为 30 最少需要 5 次操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x, y &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 操作含 $+1/-1$ 以及在整除时 $/5$、 $/11$。 $x,y \le 10^4$，若 $y \ge x$ 则只能连减，代价 $y-x$。否则除法能更快逼近，但未必已整除，可先加减余数或补到下一个倍数再除。
>
> $\textit{dfs}(x)$ 比较「一路减到 $y$」与四种「对齐后除 $5$ 或 $11$」的后续。记忆化避免重复状态；搜索只向变小的方向，保证结束。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Operations are $\pm 1$ and, when divisible, division by $5$ or $11$. $x,y \le 10^4$. If $y \ge x$ only decrements remain, costing $y-x$. Otherwise division can jump, but $x$ may need $\pm$ to the next multiple first.
>
> $\textit{dfs}(x)$ compares walking down to $y$ with the four “align then divide by $5$ or $11$” tails. Memoization reuses states; the search only shrinks $x$, so it terminates.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 x 与 y"]) --> A["初始化记忆表 f，调用 dfs(x)"]
    A --> B{"y ≥ x?"}
    B -->|"是"| C(["返回 y - x"])
    B -->|"否"| D["候选代价取 x-y 与对齐除 5（向上/向下取整倍数）的递归最小值"]
    D --> E["再与对齐除 11（向上/向下取整倍数）的递归代价比较"]
    E --> F(["存入 f[x] 并返回最少步数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2998 Minimum Number of Operations to Make X and Y Equal.js](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
function minimumOperationsToMakeEqual(x, y) {
    const f = new Map();
    const dfs = (x)=>{
        if (y >= x) {
            return y - x;
        }
        if (f.has(x)) {
            return f.get(x);
        }
        const a = x % 5 + 1 + dfs(x / 5 | 0);
        const b = 5 - x % 5 + 1 + dfs((x / 5 | 0) + 1);
        const c = x % 11 + 1 + dfs(x / 11 | 0);
        const d = 11 - x % 11 + 1 + dfs((x / 11 | 0) + 1);
        const ans = Math.min(x - y, a, b, c, d);
        f.set(x, ans);
        return ans;
    };
    return dfs(x);
}
```

### Go

> 源码：[2998 Minimum Number of Operations to Make X and Y Equal.go](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/

func minimumOperationsToMakeEqual(x int, y int) int {
	f := map[int]int{}
	var dfs func(int) int
	dfs = func(x int) int {
		if y >= x {
			return y - x
		}
		if v, ok := f[x]; ok {
			return v
		}
		a := x%5 + 1 + dfs(x/5)
		b := 5 - x%5 + 1 + dfs(x/5+1)
		c := x%11 + 1 + dfs(x/11)
		d := 11 - x%11 + 1 + dfs(x/11+1)
		f[x] = min(x-y, a, b, c, d)
		return f[x]
	}
	return dfs(x)
}
```

### Rust

> 源码：[2998 Minimum Number of Operations to Make X and Y Equal.rs](./2998%20Minimum%20Number%20of%20Operations%20to%20Make%20X%20and%20Y%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_operations_to_make_equal(x: i32, y: i32) -> i32 {
        fn dfs(x: i32, y: i32, f: &mut HashMap<i32, i32>) -> i32 {
            if y >= x {
                return y - x;
            }
            if let Some(&v) = f.get(&x) {
                return v;
            }
            let a = x % 5 + 1 + dfs(x / 5, y, f);
            let b = 5 - x % 5 + 1 + dfs(x / 5 + 1, y, f);
            let c = x % 11 + 1 + dfs(x / 11, y, f);
            let d = 11 - x % 11 + 1 + dfs(x / 11 + 1, y, f);
            let res = (x - y).min(a).min(b).min(c).min(d);
            f.insert(x, res);
            res
        }

        let mut f = HashMap::new();
        dfs(x, y, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2998](https://leetcode.cn/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/) · [LeetCode #2998](https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/)。

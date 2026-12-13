# [3955. 成本限制的有效二进制字符串 (Valid Binary Strings With Cost Limit)](https://leetcode.cn/problems/valid-binary-strings-with-cost-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-binary-strings-with-cost-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/) | 源码：[JavaScript](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.js) · [Go](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.go) · [Rust](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>二进制字符串 <code>s</code> 的<strong>&nbsp;成本</strong>&nbsp;定义为所有满足 <code>s[i] == '1'</code> 的下标 <code>i</code>（从 0 开始）的总和。</p>

<p>如果一个二进制字符串满足以下条件，则认为它是<strong>&nbsp;有效</strong>&nbsp;的：</p>

<ul>
	<li>不包含两个连续的 <code>'1'</code> 字符。</li>
	<li>它的&nbsp;<strong>成本&nbsp;小于等于</strong> <code>k</code>。</li>
</ul>

<p>返回所有长度为 <code>n</code> 的有效二进制字符串列表，顺序不限。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">["000","010","100"]</span></p>

<p><strong>解释：</strong></p>

<p>长度为 3 且不含连续 <code>'1'</code> 的二进制字符串有：</p>

<ul>
	<li><code>"000"</code>：<code>cost = 0</code></li>
	<li><code>"100"</code>：<code>cost = 0</code></li>
	<li><code>"010"</code>：<code>cost = 1</code></li>
	<li><code>"001"</code>：<code>cost = 2</code></li>
	<li><code>"101"</code>：<code>cost = 0 + 2 = 2</code></li>
</ul>

<p>其中，成本小于等于 <code>k = 1</code> 的字符串为 <code>"000"</code>、<code>"010"</code> 和 <code>"100"</code>。</p>

<p>因此，有效字符串为 <code>["000", "010", "100"]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1, k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">["0","1"]</span></p>

<p><strong>解释：</strong></p>

<p>长度为 1 的有效二进制字符串为 <code>"0"</code> 和 <code>"1"</code>。</p>

<p>因此，答案为 <code>["0", "1"]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 12</code></li>
	<li><code>0 &lt;= k &lt;= n * (n - 1) / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> $n\le 12$，全部二进制串只有 $2^n$ 个，但还要满足「相邻 $1$ 不相邻」以及 $1$ 的下标和 $\le k$。按位 DFS 构造即可列出全部合法串。
>
> 每位可放 $0$；仅当前一位不是 $1$ 且 $\textit{tot}+i\le k$ 时才放 $1$。到达长度 $n$ 则收集当前路径。
>
> 搜索树规模受独立集约束，远小于 $2^n$。

我们希望生成长度为 $n$ 的二进制字符串，并满足：

- 每个 `1` 的位置 $i$（从 $0$ 开始）累加的总和不超过 $k$，即

$$
\sum_{i \mid s_i = 1} i \le k
$$

- 任意连续的 `1` 不能直接相邻。

因此，我们设计一个递归函数 $\textit{dfs}(i, \textit{tot})$，表示：

- 当前处理到字符串的第 $i$ 个位置；
- 当前已经放置的所有 `1` 的下标之和为 $\textit{tot}$。

#### 递归逻辑

**1. 递归终止条件**

当 $i \ge n$ 时，说明长度为 $n$ 的字符串已经构造完成，将当前路径加入答案。

**2. 选择 `0`**

当前位置始终可以放置 `0`，递归调用 $\textit{dfs}(i + 1, \textit{tot})$，由于当前位置放置的是 `0`，因此总和不发生变化。

**3. 选择 `1`**

只有同时满足以下两个条件时，当前位置才能放置 `1`：前一个字符不存在或为 `0` 并且 $\textit{tot} + i \le k$。此时递归调用 $\textit{dfs}(i + 1, \textit{tot} + i)$。

**4. 回溯**

每次递归返回后，撤销当前选择，恢复到进入递归前的状态，从而继续搜索其他可能的方案。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> $n\le 12$, so $2^n$ strings exist, but we also need no two adjacent ones and the sum of one-indices $\le k$. A positional DFS lists every valid string.
>
> A position may always take $0$; it takes $1$ only when the previous bit is not $1$ and $\textit{tot}+i\le k$. At length $n$ the path is recorded.
>
> The independent-set constraint keeps the search much smaller than $2^n$.

We want to generate binary strings of length $n$ that satisfy the following conditions:

- The sum of the positions $i$ (0-indexed) of each `1` does not exceed $k$, which can be expressed as:

$$
\sum_{i \mid s_i = 1} i \le k
$$

- No two `1`s can be adjacent to each other.

Therefore, we design a recursive function $\textit{dfs}(i, \textit{tot})$, where:

- $i$ represents the current position being processed in the string;
- $\textit{tot}$ represents the sum of the indices of all `1`s placed so far.

#### Recursive Logic

**1. Base Case (Termination Condition)**

When $i \ge n$, it means a string of length $n$ has been fully constructed. At this point, add the current path to the answer list.

**2. Choosing `0`**

A `0` can always be placed at the current position. We recursively call $\textit{dfs}(i + 1, \textit{tot})$. Since a `0` is placed, the total sum $\textit{tot}$ remains unchanged.

**3. Choosing `1`**

A `1` can be placed at the current position only if both of the following conditions are met: the previous character does not exist (or is `0`), and $\textit{tot} + i \le k$. In this case, we recursively call $\textit{dfs}(i + 1, \textit{tot} + i)$.

**4. Backtracking**

After each recursive call returns, we undo the current choice to restore the state before entering the recursion, allowing the algorithm to explore other possible combinations.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与下标和上限 k"]) --> A["从第 0 位启动回溯搜索 dfs(i, tot)"]
    A --> B{"i 是否达到长度 n?"}
    B -->|"是"| C["将当前构造串加入结果列表"]
    B -->|"否"| D["尝试在当前位放置 0 并递归 i+1"]
    D --> E{"前一位非 1 且 tot + i ≤ k?"}
    E -->|"是"| F["放置 1 并递归 i+1 后回溯"]
    E -->|"否"| A
    F --> Z(["搜索结束返回全部合法串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3955 Valid Binary Strings With Cost Limit.js](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
function generateValidStrings(n, k) {
    const ans = [];
    const path = [];
    const dfs = (i, tot)=>{
        if (i >= n) {
            ans.push(path.join(''));
            return;
        }
        path.push('0');
        dfs(i + 1, tot);
        path.pop();
        if ((path.length === 0 || path[path.length - 1] === '0') && tot + i <= k) {
            path.push('1');
            dfs(i + 1, tot + i);
            path.pop();
        }
    };
    dfs(0, 0);
    return ans;
}
```

### Go

> 源码：[3955 Valid Binary Strings With Cost Limit.go](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.go)

```go
// @desc see:https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/

func generateValidStrings(n int, k int) []string {
	ans := []string{}
	path := make([]byte, 0, n)

	var dfs func(int, int)
	dfs = func(i, tot int) {
		if i >= n {
			ans = append(ans, string(path))
			return
		}

		path = append(path, '0')
		dfs(i+1, tot)
		path = path[:len(path)-1]

		if (len(path) == 0 || path[len(path)-1] == '0') && tot+i <= k {
			path = append(path, '1')
			dfs(i+1, tot+i)
			path = path[:len(path)-1]
		}
	}

	dfs(0, 0)

	return ans
}
```

### Rust

> 源码：[3955 Valid Binary Strings With Cost Limit.rs](./3955%20Valid%20Binary%20Strings%20With%20Cost%20Limit.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/

use std::str;

struct Context {
    base: Vec<u8>,
    result: Vec<String>,
}

impl Context {
    fn add_result(&mut self) {
        self.result.push(str::from_utf8(&self.base).unwrap().to_string());
    }
}

impl Solution {
    fn helper(context: &mut Context, n: u32, k: u32) {
        if n == 0 {
            context.add_result();
        } else {
            context.base.push(b'0');
            Self::helper(context, n - 1, k);
            context.base.pop();

            let cost = context.base.len() as u32;

            if cost <= k {
                context.base.push(b'1');

                if n == 1 {
                    context.add_result();
                } else {
                    context.base.push(b'0');
                    Self::helper(context, n - 2, k - cost);
                    context.base.pop();
                }

                context.base.pop();
            }
        }
    }

    pub fn generate_valid_strings(n: i32, k: i32) -> Vec<String> {
        let n = n.cast_unsigned();

        let mut context = Context {
            base: Vec::with_capacity(n as _),
            result: Vec::new(),
        };

        Self::helper(&mut context, n, k.cast_unsigned());

        context.result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3955](https://leetcode.cn/problems/valid-binary-strings-with-cost-limit/description/) · [LeetCode #3955](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/)。

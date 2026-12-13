# [3211. 生成不含相邻零的二进制字符串 (Generate Binary Strings Without Adjacent Zeros)](https://leetcode.cn/problems/generate-binary-strings-without-adjacent-zeros/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-binary-strings-without-adjacent-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/) | 源码：[JavaScript](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.js) · [Go](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.go) · [Rust](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>。</p>

<p>如果一个二进制字符串 <code>x</code> 的所有长度为 2 的<span data-keyword="substring-nonempty">子字符串</span>中包含 <strong>至少</strong> 一个 <code>"1"</code>，则称 <code>x</code> 是一个<strong> 有效</strong> 字符串。</p>

<p>返回所有长度为 <code>n</code> 的<strong> 有效</strong> 字符串，可以以任意顺序排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">["010","011","101","110","111"]</span></p>

<p><strong>解释：</strong></p>

<p>长度为 3 的有效字符串有：<code>"010"</code>、<code>"011"</code>、<code>"101"</code>、<code>"110"</code> 和 <code>"111"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">["0","1"]</span></p>

<p><strong>解释：</strong></p>

<p>长度为 1 的有效字符串有：<code>"0"</code> 和 <code>"1"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 18</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> $n\le 18$，长度为 $n$ 的二进制串共 $2^n$ 个，先生成再过滤相邻 $00$ 可以接受，但大量非法前缀不必展开。
>
> 按位 DFS：在位置 $i$ 尝试填 $0$ 或 $1$，仅当填 $0$ 时要求 $i=0$ 或前一位为 $1$。走到长度 $n$ 即收入答案。剪枝后搜索树恰好对应全体合法串。

我们可以枚举长度为 $n$ 的二进制字符串的每个位置 $i$，然后对于每个位置 $i$，我们可以枚举其可以取的值 $j$，如果 $j$ 为 $0$，那么我们需要判断其前一个位置是否为 $1$，如果为 $1$，则可以继续递归下去，否则不合法，如果 $j$ 为 $1$，则直接递归下去。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> $n\le 18$, so there are $2^n$ binary strings and generate-then-filter would fit, but illegal prefixes need not be expanded.
>
> DFS position $i$ trying $0$ or $1$, and allow $0$ only when $i=0$ or the previous bit is $1$. A string of length $n$ is recorded. After this prune the search tree is exactly the set of valid strings.

We can enumerate each position $i$ of a binary string of length $n$, and for each position $i$, we can enumerate the possible value $j$ it can take. If $j$ is $0$, then we need to check if its previous position is $1$. If it is $1$, we can continue to recurse further; otherwise, it is invalid. If $j$ is $1$, then we directly recurse further.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n"]) --> A["初始化空路径 t 与结果集 ans"]
    A --> B{"当前深度 i ≥ n?"}
    B -->|"是"| C["将路径 t 拼接收入 ans 并返回"]
    B -->|"否"| D["尝试放入字符 1 继续 dfs(i + 1)"]
    D --> E{"i = 0 或 t[i-1] = 1?"}
    E -->|"是"| F["尝试放入字符 0 并 dfs(i + 1)"]
    E -->|"否"| G["回溯弹出"]
    F --> G
    G --> Z(["返回全部合法串 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3211 Generate Binary Strings Without Adjacent Zeros.js](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
function validStrings(n) {
    const ans = [];
    const t = [];
    const dfs = (i)=>{
        if (i >= n) {
            ans.push(t.join(''));
            return;
        }
        for(let j = 0; j < 2; ++j){
            if (j == 0 && (i == 0 || t[i - 1] == '1') || j == 1) {
                t.push(j.toString());
                dfs(i + 1);
                t.pop();
            }
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[3211 Generate Binary Strings Without Adjacent Zeros.go](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/

func validStrings(n int) (ans []string) {
	t := []byte{}
	var dfs func(int)
	dfs = func(i int) {
		if i >= n {
			ans = append(ans, string(t))
			return
		}
		for j := 0; j < 2; j++ {
			if (j == 0 && (i == 0 || t[i-1] == '1')) || j == 1 {
				t = append(t, byte('0'+j))
				dfs(i + 1)
				t = t[:len(t)-1]
			}
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[3211 Generate Binary Strings Without Adjacent Zeros.rs](./3211%20Generate%20Binary%20Strings%20Without%20Adjacent%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/

struct Context {
    buffer: String,
    result: Vec<String>,
    length: usize,
}

impl Context {
    fn emit(&mut self) {
        self.result.push(self.buffer.clone());
    }

    fn push<const C: char>(&mut self, f: impl FnOnce(&mut Self)) {
        self.buffer.push(C);
        self.length -= 1;

        f(self);

        self.length += 1;
        self.buffer.pop();
    }
}

impl Solution {
    fn dfs_0(context: &mut Context) {
        if context.length == 0 {
            context.emit();
        } else {
            context.push::<'1'>(Self::dfs_1);
        }
    }

    fn dfs_1(context: &mut Context) {
        if context.length == 0 {
            context.emit();
        } else {
            context.push::<'0'>(Self::dfs_0);
            context.push::<'1'>(Self::dfs_1);
        }
    }

    pub fn valid_strings(n: i32) -> Vec<String> {
        let n = n.cast_unsigned() as usize;

        let mut context = Context {
            buffer: String::with_capacity(n),
            result: Vec::new(),
            length: n,
        };

        Self::dfs_1(&mut context);

        context.result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3211](https://leetcode.cn/problems/generate-binary-strings-without-adjacent-zeros/description/) · [LeetCode #3211](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/)。

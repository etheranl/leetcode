# [650. 两个键的键盘 (2 Keys Keyboard)](https://leetcode.cn/problems/2-keys-keyboard/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/2-keys-keyboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/2-keys-keyboard/description/) | 源码：[JavaScript](./650%202%20Keys%20Keyboard.js) · [Go](./650%202%20Keys%20Keyboard.go) · [Rust](./650%202%20Keys%20Keyboard.rs)

## 题目描述

<p>最初记事本上只有一个字符 <code>'A'</code> 。你每次可以对这个记事本进行两种操作：</p>

<ul>
	<li><code>Copy All</code>（复制全部）：复制这个记事本中的所有字符（不允许仅复制部分字符）。</li>
	<li><code>Paste</code>（粘贴）：粘贴<strong> 上一次 </strong>复制的字符。</li>
</ul>

<p>给你一个数字&nbsp;<code>n</code> ，你需要使用最少的操作次数，在记事本上输出 <strong>恰好</strong>&nbsp;<code>n</code>&nbsp;个 <code>'A'</code> 。返回能够打印出&nbsp;<code>n</code>&nbsp;个 <code>'A'</code> 的最少操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>3
<strong>输出：</strong>3
<strong>解释：</strong>
最初, 只有一个字符 'A'。
第 1 步, 使用 <strong>Copy All</strong> 操作。
第 2 步, 使用 <strong>Paste </strong>操作来获得 'AA'。
第 3 步, 使用 <strong>Paste</strong> 操作来获得 'AAA'。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 1 个 `A` 出发，只靠复制与粘贴得到 $n$ 个。操作序列对应把当前长度倍增或累加，搜索树很宽。
>
> 若最后一次是把长度为 $n/j$ 的文本粘贴到共 $j$ 份，则 $\textit{dfs}(n)=\min(\textit{dfs}(n/j)+j)$。对因子记忆化， $n=1$ 为 $0$。

定义 $\textit{dfs}(i)$ 为输出 $i$ 个字符的最少操作次数。初始化 `dfs(1)=0`。

当 $i\gt 1$ 时，有：

$$
\textit{dfs}(i)=\min _{j \mid i} (\textit{dfs}(\frac{i}{j})+j, i), 2\leq j\lt i
$$

时间复杂度 $O(n \sqrt{n})$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Start from one `A` and reach $n$ by copy and paste. The search tree of sequences is wide.
>
> If the last step pastes a block of length $n/j$ into $j$ copies, $\textit{dfs}(n)=\min(\textit{dfs}(n/j)+j)$. Memoize over factors; $n=1$ costs $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标字符数 n"]) --> A["初始化 dp[1] = 0，其余为无穷大"]
    A --> B{"外层遍历长度 i 从 2 到 n?"}
    B -->|"否"| Z(["返回最少操作数 dp[n]"])
    B -->|"是"| C["内层枚举因子 j 从 1 到 i/2"]
    C --> D{"i mod j == 0?"}
    D -->|"是"| E["更新 dp[i] = min(dp[i], dp[j] + i / j)"]
    D -->|"否"| C
    E --> C
    C -->|"j 枚举完"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[650 2 Keys Keyboard.js](./650%202%20Keys%20Keyboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/2-keys-keyboard/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var minSteps = function (n) {
    const dp = Array(n + 1).fill(1000);
    dp[1] = 0;

    for (let i = 2; i <= n; i++) {
        for (let j = 1, half = i / 2; j <= half; j++) {
            if (i % j === 0) {
                dp[i] = Math.min(dp[i], dp[j] + i / j);
            }
        }
    }

    return dp[n];
};
```

### Go

> 源码：[650 2 Keys Keyboard.go](./650%202%20Keys%20Keyboard.go)

```go
// @desc see:https://leetcode.com/problems/2-keys-keyboard/description/

func minSteps(n int) int {
	f := make([]int, n+1)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(n int) int {
		if n == 1 {
			return 0
		}
		if f[n] != -1 {
			return f[n]
		}
		ans := n
		for i := 2; i*i <= n; i++ {
			if n%i == 0 {
				ans = min(ans, dfs(n/i)+i)
			}
		}
		return ans
	}
	return dfs(n)
}
```

### Rust

> 源码：[650 2 Keys Keyboard.rs](./650%202%20Keys%20Keyboard.rs)

```rust
// @desc see:https://leetcode.com/problems/2-keys-keyboard/description/

use std::cmp::Ordering;
use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn min_steps(n: i32) -> i32 {
        if n == 1 {
            0
        } else {
            let n = n as usize;
            let mut visited = vec![false; n * n];
            let mut queue = VecDeque::from([(1_usize, 0_usize)]);
            let mut depth = 1;

            visited[n] = true;

            loop {
                for _ in 0..queue.len() {
                    let (notepad, clipboard) = queue.pop_front().unwrap();
                    let paste = notepad + clipboard;

                    match paste.cmp(&n) {
                        Ordering::Less => {
                            if !mem::replace(&mut visited[n * paste + clipboard], true) {
                                queue.push_back((paste, clipboard));
                            }
                        }
                        Ordering::Equal => return depth,
                        Ordering::Greater => {}
                    }

                    if !mem::replace(&mut visited[n * notepad + notepad], true) {
                        queue.push_back((notepad, notepad));
                    }
                }

                depth += 1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #650](https://leetcode.cn/problems/2-keys-keyboard/description/) · [LeetCode #650](https://leetcode.com/problems/2-keys-keyboard/description/)。

# [651. 四个键的键盘 (4 Keys Keyboard) 🔒](https://leetcode.cn/problems/4-keys-keyboard/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/4-keys-keyboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/4-keys-keyboard/description/) | 源码：[JavaScript](./651%204%20Keys%20Keyboard.js) · [Go](./651%204%20Keys%20Keyboard.go) · [Rust](./651%204%20Keys%20Keyboard.rs)

## 题目描述

<p>假设你有一个特殊的键盘包含下面的按键：</p>

<ul>
	<li><code>A</code>：在屏幕上打印一个 <code>'A'</code>。</li>
	<li><code>Ctrl-A</code>：选中整个屏幕。</li>
	<li><code>Ctrl-C</code>：复制选中区域到缓冲区。</li>
	<li><code>Ctrl-V</code>：将缓冲区内容输出到上次输入的结束位置，并显示在屏幕上。</li>
</ul>

<p>现在，<em>你可以 <strong>最多</strong> 按键 <code>n</code>&nbsp;次（使用上述四种按键），返回屏幕上最多可以显示&nbsp;<code>'A'</code>&nbsp;的个数&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 3
<strong>输出:</strong> 3
<strong>解释:</strong> 
我们最多可以在屏幕上显示三个'A'通过如下顺序按键：
A, A, A
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 7
<strong>输出:</strong> 9
<strong>解释:</strong> 
我们最多可以在屏幕上显示九个'A'通过如下顺序按键：
A, A, A, Ctrl A, Ctrl C, Ctrl V, Ctrl V
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 四个按键含全选与复制，最优序列几乎总是「输入若干 A，再反复粘贴」。穷举按键串长度为 $n\le 50$ 尚可，但状态可用 DP 压掉。
>
> $dp[i]$ 为 $i$ 次按键的最大 `A` 数。要么全按 A 得 $i$，要么在 $j$ 处 Ctrl-A，此后粘贴 $i-j$ 次，得到 $dp[j-1]\times(i-j)$。

定义 $dp[i]$ 表示前 $i$ 个按键可以显示的最大个数。

我们可以发现，要显示最多的 `A`，要么一直按 `A`，要么以 `Ctrl-V` 结束。

- 一直按 `A` 的情况，满足 $dp[i] = i$。
- 以 `Ctrl-V` 结束的情况，我们枚举对应的 `Ctrl-A` 的位置 $j$，可以得到 $dp[i]=\max(dp[i], dp[j-1] \times (i - j))$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With Select-All and Copy, an optimal sequence types some `A`s and then pastes. Enumerating key strings is unnecessary.
>
> $dp[i]$ is the most `A`s with $i$ keystrokes: either $i$ typed `A`s, or Ctrl-A at $j$ then paste $i-j$ times, giving $dp[j-1]\times(i-j)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入最大按键次数 n"]) --> A["初始化 dp[0..n] = 0"]
    A --> B{"遍历按键数 i 从 1 到 n?"}
    B -->|"否"| Z(["返回最多字符数 dp[n]"])
    B -->|"是"| C["先按直接输入 A 初始化 dp[i] = dp[i - 1] + 1"]
    C --> D["枚举粘贴起点 j 从 2 到 i - 1"]
    D --> E["更新 dp[i] = max(dp[i], dp[j - 2] × (i - j + 1))"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[651 4 Keys Keyboard.js](./651%204%20Keys%20Keyboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/4-keys-keyboard/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var maxA = function(n) {
  const dp = new Array(n + 1).fill(0);

  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i - 1] + 1;
    for (let j = 2; j < i; j++) {
      dp[i] = Math.max(dp[i], dp[j - 2] * (i - j + 1));
    }
  }

  return dp[n];
};
```

### Go

> 源码：[651 4 Keys Keyboard.go](./651%204%20Keys%20Keyboard.go)

```go
// @desc see:https://leetcode.com/problems/4-keys-keyboard/description/

func maxA(n int) int {
	dp := make([]int, n+1)
	for i := range dp {
		dp[i] = i
	}
	for i := 3; i < n+1; i++ {
		for j := 2; j < i-1; j++ {
			dp[i] = max(dp[i], dp[j-1]*(i-j))
		}
	}
	return dp[n]
}
```

### Rust

> 源码：[651 4 Keys Keyboard.rs](./651%204%20Keys%20Keyboard.rs)

```rust
// @desc see:https://leetcode.com/problems/4-keys-keyboard/description/

impl Solution {
    pub fn max_a(n: i32) -> i32 {
        let n = n as usize;
        let mut dp = vec![0; n + 1];
        for i in 0..=n {
            dp[i] = i as i32;
            if i > 2 {
                for j in 1..i - 2 {
                    dp[i] = dp[i].max(dp[j] * (i - j - 1) as i32);
                }
            }
        }
        dp[n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #651](https://leetcode.cn/problems/4-keys-keyboard/description/) · [LeetCode #651](https://leetcode.com/problems/4-keys-keyboard/description/)。

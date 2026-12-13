# [2836. 在传球游戏中最大化函数值 (Maximize Value of Function in a Ball Passing Game)](https://leetcode.cn/problems/maximize-value-of-function-in-a-ball-passing-game/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-value-of-function-in-a-ball-passing-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/) | 源码：[JavaScript](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.js) · [Go](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.go) · [Rust](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>receiver</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>总共有&nbsp;<code>n</code>&nbsp;名玩家，玩家 <strong>编号</strong>&nbsp;互不相同，且为&nbsp;<code>[0, n - 1]</code>&nbsp;中的整数。这些玩家玩一个传球游戏，<code>receiver[i]</code>&nbsp;表示编号为 <code>i</code>&nbsp;的玩家会传球给编号为 <code>receiver[i]</code>&nbsp;的玩家。玩家可以传球给自己，也就是说&nbsp;<code>receiver[i]</code>&nbsp;可能等于&nbsp;<code>i</code>&nbsp;。</p>

<p>你需要从 <code>n</code>&nbsp;名玩家中选择一名玩家作为游戏开始时唯一手中有球的玩家，球会被传 <strong>恰好</strong>&nbsp;<code>k</code>&nbsp;次。</p>

<p>如果选择编号为 <code>x</code>&nbsp;的玩家作为开始玩家，定义函数&nbsp;<code>f(x)</code>&nbsp;表示从编号为&nbsp;<code>x</code>&nbsp;的玩家开始，<code>k</code>&nbsp;次传球内所有接触过球玩家的编号之&nbsp;<strong>和</strong>&nbsp;，如果有玩家多次触球，则 <strong>累加多次</strong>&nbsp;。换句话说，&nbsp;<code>f(x) = x + receiver[x] + receiver[receiver[x]] + ... + receiver<sup>(k)</sup>[x]</code>&nbsp;。</p>

<p>你的任务时选择开始玩家 <code>x</code>&nbsp;，目的是<strong>&nbsp;最大化</strong>&nbsp;<code>f(x)</code>&nbsp;。</p>

<p>请你返回函数的 <strong>最大值</strong>&nbsp;。</p>

<p><strong>注意：</strong><code>receiver</code>&nbsp;可能含有重复元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<th style="padding: 5px; border: 1px solid black;">传递次数</th>
			<th style="padding: 5px; border: 1px solid black;">传球者编号</th>
			<th style="padding: 5px; border: 1px solid black;">接球者编号</th>
			<th style="padding: 5px; border: 1px solid black;">x + 所有接球者编号</th>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">0</td>
			<td style="padding: 5px; border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">3</td>
			<td style="padding: 5px; border: 1px solid black;">0</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">4</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">6</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<pre>
<b>输入：</b>receiver = [2,0,1], k = 4
<b>输出：</b>6
<b>解释：</b>上表展示了从编号为 x = 2 开始的游戏过程。
从表中可知，f(2) 等于 6 。
6 是能得到最大的函数值。
所以输出为 6 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<th style="padding: 5px; border: 1px solid black;">传递次数</th>
			<th style="padding: 5px; border: 1px solid black;">传球者编号</th>
			<th style="padding: 5px; border: 1px solid black;">接球者编号</th>
			<th style="padding: 5px; border: 1px solid black;">x + 所有接球者编号</th>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">&nbsp;</td>
			<td style="padding: 5px; border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">4</td>
			<td style="padding: 5px; border: 1px solid black;">3</td>
			<td style="padding: 5px; border: 1px solid black;">7</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">3</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">9</td>
		</tr>
		<tr>
			<td style="padding: 5px; border: 1px solid black;">3</td>
			<td style="padding: 5px; border: 1px solid black;">2</td>
			<td style="padding: 5px; border: 1px solid black;">1</td>
			<td style="padding: 5px; border: 1px solid black;">10</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<pre>
<b>输入：</b>receiver = [1,1,1,2,3], k = 3
<b>输出：</b>10
<b>解释：</b>上表展示了从编号为 x = 4 开始的游戏过程。
从表中可知，f(4) 等于 10 。
10 是能得到最大的函数值。
所以输出为 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= receiver.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= receiver[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>10</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 倍增

> **思考**
>
> 从每名玩家沿 $\textit{receiver}$ 走 $k$ 步并累加编号， $k$ 很大，逐步模拟不可行。传球关系是函数图，可用倍增： $f[i][j]$ 为走 $2^j$ 步到达的点， $g[i][j]$ 为这段路径上的编号和（不含终点）。按 $k$ 的二进制位拼接即可。

题目要我们寻找从每个玩家 $i$ 开始，传球 $k$ 次内所有接触过球玩家的编号之和的最大值。如果暴力求解，需要从 $i$ 开始向上遍历 $k$ 次，时间复杂度为 $O(k)$，显然会超时。

我们可以使用动态规划，结合倍增的思想来处理。

我们定义 $f[i][j]$ 表示从玩家 $i$ 开始，传球 $2^j$ 次所能到达的玩家编号，定义 $g[i][j]$ 表示从玩家 $i$ 开始，传球 $2^j$ 次所能到达的玩家编号之和（不包括最后一个玩家）。

当 $j=0$ 是，传球次数为 $1$，所以 $f[i][0] = \textit{receiver}[i]$，而 $g[i][0] = i$。

当 $j \gt 0$ 时，传球次数为 $2^j$，相当于从玩家 $i$ 开始，传球 $2^{j-1}$ 次，再从玩家 $f[i][j-1]$ 开始，传球 $2^{j-1}$ 次，所以 $f[i][j] = f[f[i][j-1]][j-1]$，而 $g[i][j] = g[i][j-1] + g[f[i][j-1]][j-1]$。

接下来，我们可以枚举每个玩家 $i$ 作为开始玩家，然后根据 $k$ 的二进制表示，累计向上查询，最终得到玩家 $i$ 开始，传球 $k$ 次内所有接触过球玩家的编号之和的最大值。

时间复杂度 $O(n \log k)$，空间复杂度 $O(n \log k)$。其中 $n$ 为玩家数。

相似题目：

- [1483. 树节点的第 K 个祖先](https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1483.Kth%20Ancestor%20of%20a%20Tree%20Node/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Binary Lifting

> **Thinking**
>
> Walking $k$ steps from every player is too slow for large $k$. The receiver map is a functional graph, so binary lifting applies: $f[i][j]$ is the node after $2^j$ passes and $g[i][j]$ is the sum of ids on that segment (excluding the last). Compose those jumps along the bits of $k$.

The problem asks us to find the maximum sum of the player IDs who have touched the ball within $k$ passes starting from each player $i$. If we solve it by brute force, we need to traverse upwards $k$ times starting from $i$, with a time complexity of $O(k)$, which will obviously time out.

We can use dynamic programming combined with binary lifting to handle this.

We define $f[i][j]$ as the player ID that can be reached by passing the ball $2^j$ times starting from player $i$, and define $g[i][j]$ as the sum of the player IDs that can be reached by passing the ball $2^j$ times starting from player $i$ (excluding the last player).

When $j=0$, the number of passes is $1$, so $f[i][0] = \textit{receiver}[i]$, and $g[i][0] = i$.

When $j > 0$, the number of passes is $2^j$, which is equivalent to passing the ball $2^{j-1}$ times starting from player $i$, and then passing the ball $2^{j-1}$ times starting from player $f[i][j-1]$, so $f[i][j] = f[f[i][j-1]][j-1]$, and $g[i][j] = g[i][j-1] + g[f[i][j-1]][j-1]$.

Next, we can enumerate each player $i$ as the starting player, then accumulate upwards according to the binary representation of $k$, and finally get the maximum sum of the player IDs who have touched the ball within $k$ passes starting from player $i$.

The time complexity is $O(n \log k)$, and the space complexity is $O(n \log k)$, where $n$ is the number of players.

Similar problems:

- [1483. Kth Ancestor of a Tree Node](https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1483.Kth%20Ancestor%20of%20a%20Tree%20Node/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 receiver 与步数 k"]) --> A["初始化 2 的幂次跳跃表 jump 与路径和 jumpSum"]
    A --> B["从低到高枚举 k 的二进制位"]
    B --> C{"当前二进制位为 1?"}
    C -->|"是"| D["各起点沿 jump 跳一步并累加 jumpSum"]
    C -->|"否"| E["保持当前位置与累计和"]
    D --> F["倍增合并 jump 与 jumpSum 至下一幂次"]
    E --> F
    F --> B
    B -->|"所有位枚举完"| Z(["取所有起点路径和加起点编号的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2836 Maximize Value of Function in a Ball Passing Game.js](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/
 */

/**
 * @param {number[]} receiver
 * @param {number} k
 * @return {number}
 */
var getMaxFunctionValue = function(receiver, k) {
  const n = receiver.length;
  const pos = new Int32Array(n);
  const sum = new Float64Array(n);
  let jump = new Int32Array(n);
  let jumpSum = new Float64Array(n);
  let nextJump = new Int32Array(n);
  let nextSum = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    pos[i] = i;
    sum[i] = i;
    jump[i] = receiver[i];
    jumpSum[i] = receiver[i];
  }

  let rem = k;
  while (rem > 0) {
    if (rem % 2 === 1) {
      for (let i = 0; i < n; i++) {
        const p = pos[i];
        sum[i] += jumpSum[p];
        pos[i] = jump[p];
      }
    }
    rem = Math.floor(rem / 2);
    if (rem > 0) {
      for (let i = 0; i < n; i++) {
        const mid = jump[i];
        nextJump[i] = jump[mid];
        nextSum[i] = jumpSum[i] + jumpSum[mid];
      }
      let tmpJ = jump;
      jump = nextJump;
      nextJump = tmpJ;
      let tmpS = jumpSum;
      jumpSum = nextSum;
      nextSum = tmpS;
    }
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (sum[i] > ans) ans = sum[i];
  }
  return ans;
};
```

### Go

> 源码：[2836 Maximize Value of Function in a Ball Passing Game.go](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.go)

```go
// @desc see:https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/

func getMaxFunctionValue(receiver []int, k int64) (ans int64) {
	n, m := len(receiver), bits.Len(uint(k))
	f := make([][]int, n)
	g := make([][]int64, n)
	for i := range f {
		f[i] = make([]int, m)
		g[i] = make([]int64, m)
		f[i][0] = receiver[i]
		g[i][0] = int64(i)
	}
	for j := 1; j < m; j++ {
		for i := 0; i < n; i++ {
			f[i][j] = f[f[i][j-1]][j-1]
			g[i][j] = g[i][j-1] + g[f[i][j-1]][j-1]
		}
	}
	for i := 0; i < n; i++ {
		p := i
		t := int64(0)
		for j := 0; j < m; j++ {
			if k>>j&1 == 1 {
				t += g[p][j]
				p = f[p][j]
			}
		}
		ans = max(ans, t+int64(p))
	}
	return
}
```

### Rust

> 源码：[2836 Maximize Value of Function in a Ball Passing Game.rs](./2836%20Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/

impl Solution {
    pub fn get_max_function_value(receiver: Vec<i32>, k: i64) -> i64 {
        let n = receiver.len();
        let m = (64 - k.leading_zeros()).max(1) as usize;
        let mut f = vec![vec![0usize; m]; n];
        let mut g = vec![vec![0i64; m]; n];
        for i in 0..n {
            f[i][0] = receiver[i] as usize;
            g[i][0] = i as i64;
        }
        for j in 1..m {
            for i in 0..n {
                let mid = f[i][j - 1];
                f[i][j] = f[mid][j - 1];
                g[i][j] = g[i][j - 1] + g[mid][j - 1];
            }
        }
        let mut ans = 0i64;
        for i in 0..n {
            let mut p = i;
            let mut t = 0i64;
            for j in 0..m {
                if (k >> j) & 1 == 1 {
                    t += g[p][j];
                    p = f[p][j];
                }
            }
            ans = ans.max(t + p as i64);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2836](https://leetcode.cn/problems/maximize-value-of-function-in-a-ball-passing-game/description/) · [LeetCode #2836](https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/)。

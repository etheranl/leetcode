# [351. 安卓系统手势解锁 (Android Unlock Patterns) 🔒](https://leetcode.cn/problems/android-unlock-patterns/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/android-unlock-patterns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/android-unlock-patterns/description/) | 源码：[JavaScript](./351%20Android%20Unlock%20Patterns.js) · [Go](./351%20Android%20Unlock%20Patterns.go) · [Rust](./351%20Android%20Unlock%20Patterns.rs)

## 题目描述

<p>我们都知道安卓有个手势解锁的界面，是一个&nbsp;<code>3 x 3</code><strong> </strong>的点所绘制出来的网格。用户可以设置一个 “解锁模式” ，通过连接特定序列中的点，形成一系列彼此连接的线段，每个线段的端点都是序列中两个连续的点。如果满足以下两个条件，则 <code>k</code> 点序列是有效的解锁模式：</p>

<ul>
	<li>解锁模式中的所有点 <strong>互不相同</strong> 。</li>
	<li>假如模式中两个连续点的线段需要经过其他点的 <strong>中心</strong> ，那么要经过的点 <strong>必须提前出现</strong> 在序列中（已经经过），不能跨过任何还未被经过的点。
	<ul>
		<li>例如，点 <code>5</code> 或 <code>6</code>&nbsp;没有提前出现的情况下连接点 <code>2</code>&nbsp;和 <code>9</code>&nbsp;是有效的，因为从点 <code>2</code> 到点 <code>9</code> 的线没有穿过点 <code>5</code> 或 <code>6</code> 的中心。</li>
		<li>然而，点 <code>2</code> 没有提前出现的情况下连接点 <code>1</code> 和&nbsp;<code>3</code>&nbsp;是无效的，因为从圆点 <code>1</code> 到圆点 <code>3</code> 的直线穿过圆点 <code>2</code> 的中心。</li>
	</ul>
	</li>
</ul>

<p>以下是一些有效和无效解锁模式的示例：</p>

<p><img src="./images/android-unlock.png" /></p>

<ul>
	<li><strong>无效手势：</strong><code>[4,1,3,6]</code> ，连接点 1 和点&nbsp;3 时经过了未被连接过的&nbsp;2 号点。</li>
	<li><strong>无效手势：</strong><code>[4,1,9,2]</code> ，连接点 1 和点 9 时经过了未被连接过的 5&nbsp;号点。</li>
	<li><strong>有效手势：</strong><code>[2,4,1,3,6]</code> ，连接点 1 和点&nbsp;3 是有效的，因为虽然它经过了点&nbsp;2 ，但是点 2 在该手势中之前已经被连过了。</li>
	<li><strong>有效手势：</strong><code>[6,5,4,1,9,2]</code> ，连接点 1 和点&nbsp;9 是有效的，因为虽然它经过了按键 5 ，但是点&nbsp;5 在该手势中之前已经被连过了。</li>
</ul>

<p>给你两个整数，分别为 ​​<code>m</code> 和 <code>n</code> ，那么请返回有多少种 <strong>不同且有效的解锁模式 </strong>，是 <strong>至少</strong> 需要经过 <code>m</code> 个点，但是 <strong>不超过</strong> <code>n</code> 个点的。</p>

<p>两个解锁模式 <strong>不同</strong> 需满足：经过的点不同或者经过点的顺序不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>m = 1, n = 1
<strong>输出：</strong>9
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>m = 1, n = 2
<strong>输出：</strong>65
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 安卓九键解锁，长度在 $[m,n]$ 且骑士跳过的中间键必须已用。 $9$ 个键，状态 $9\times 2^9$，可 DFS。
>
> `cross[i][j]` 记下 $i$ 与 $j$ 之间必须经过的键。从当前键尝试未访问的 $j$，中间键为空或已用才合法。长度落入 $[m,n]$ 则计数。利用对称： $1$ 与 $2$ 各乘 $4$，再加中心 $5$。

我们定义一个二维数组 $\textit{cross}$，其中 $\textit{cross}[i][j]$ 表示数字 $i$ 和数字 $j$ 之间是否有中间数字，如果有则 $\textit{cross}[i][j]$ 的值为中间数字，否则为 $0$。

我们还需要一个一维数组 $\textit{vis}$，用来记录数字是否被使用过。

由于数字 $1$, $3$, $7$, $9$ 是对称的，因此我们只需要计算数字 $1$ 的情况，然后乘以 $4$ 即可。

由于数字 $2$, $4$, $6$, $8$ 也是对称的，因此我们只需要计算数字 $2$ 的情况，然后乘以 $4$ 即可。

最后我们再计算数字 $5$ 的情况。

我们设计一个函数 $\textit{dfs}(i, \textit{cnt})$，表示当前位于数字 $i$，且已经选了 $\textit{cnt}$ 个数字的情况下，有多少种解锁模式。

函数 $\textit{dfs}(i, \textit{cnt})$ 的执行过程如下：

如果 $\textit{cnt} \gt n$，说明当前选中的数字个数超过了 $n$，直接返回 $0$。

否则，我们将数字 $i$ 标记为已使用，然后初始化答案 $\textit{ans}$ 为 $0$。如果 $\textit{cnt} \ge m$，说明当前选中的数字个数不少于 $m$，那么答案 $\textit{ans}$ 就需要加 $1$。

接下来，我们枚举下一个数字 $j$，如果数字 $j$ 没有被使用过，且数字 $i$ 和数字 $j$ 之间没有中间数字，或者数字 $i$ 和数字 $j$ 之间的中间数字已经被使用过，那么我们就可以从数字 $j$ 出发，继续搜索，此时答案 $\textit{ans}$ 需要加上 $\textit{dfs}(j, \textit{cnt} + 1)$ 的返回值。

最后，我们将数字 $i$ 标记为未使用，然后返回答案 $\textit{ans}$。

最终的答案即为 $\textit{dfs}(1, 1) \times 4 + \textit{dfs}(2, 1) \times 4 + \textit{dfs}(5, 1)$。

时间复杂度 $O(n!)$，空间复杂度 $O(n)$。其中 $n$ 是手势的最大长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Android unlock patterns of length in $[m,n]$; a knight jump’s midpoint must already be used. Nine keys give $9\times 2^9$ states, so DFS is fine.
>
> `cross[i][j]` is the required midpoint. From $i$ try unused $j$ whose midpoint is free or already visited. Count lengths in $[m,n]$. Symmetry: start at $1$ and $2$ times four, plus center $5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入最小长度 m 与最大长度 n"]) --> A["初始化跨格表 cross 与访问标记 vis"]
    A --> B["分别从 1、2、5 出发进行 DFS"]
    B --> C{"当前长度在 [m, n] 内?"}
    C -->|"是"| D["按对称性累加合法方案数"]
    C -->|"否"| E["跳过长度统计"]
    D --> F{"枚举未访问下一点 j?"}
    E --> F
    F -->|"cross[i][j] 为 0 或已访问"| B
    F -->|"否则"| G(["乘对称系数后输出总方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[351 Android Unlock Patterns.js](./351%20Android%20Unlock%20Patterns.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/android-unlock-patterns/description/
 */

function numberOfPatterns(m, n) {
    const cross = Array(10).fill(0).map(()=>Array(10).fill(0));
    const vis = Array(10).fill(false);
    cross[1][3] = cross[3][1] = 2;
    cross[1][7] = cross[7][1] = 4;
    cross[1][9] = cross[9][1] = 5;
    cross[2][8] = cross[8][2] = 5;
    cross[3][7] = cross[7][3] = 5;
    cross[3][9] = cross[9][3] = 6;
    cross[4][6] = cross[6][4] = 5;
    cross[7][9] = cross[9][7] = 8;
    const dfs = (i, cnt)=>{
        if (cnt > n) {
            return 0;
        }
        vis[i] = true;
        let ans = 0;
        if (cnt >= m) {
            ++ans;
        }
        for(let j = 1; j < 10; ++j){
            const x = cross[i][j];
            if (!vis[j] && (x === 0 || vis[x])) {
                ans += dfs(j, cnt + 1);
            }
        }
        vis[i] = false;
        return ans;
    };
    return dfs(1, 1) * 4 + dfs(2, 1) * 4 + dfs(5, 1);
}
```

### Go

> 源码：[351 Android Unlock Patterns.go](./351%20Android%20Unlock%20Patterns.go)

```go
// @desc see:https://leetcode.com/problems/android-unlock-patterns/description/

func numberOfPatterns(m int, n int) int {
	cross := [10][10]int{}
	vis := [10]bool{}
	cross[1][3] = 2
	cross[1][7] = 4
	cross[1][9] = 5
	cross[2][8] = 5
	cross[3][7] = 5
	cross[3][9] = 6
	cross[4][6] = 5
	cross[7][9] = 8
	cross[3][1] = 2
	cross[7][1] = 4
	cross[9][1] = 5
	cross[8][2] = 5
	cross[7][3] = 5
	cross[9][3] = 6
	cross[6][4] = 5
	cross[9][7] = 8
	var dfs func(int, int) int
	dfs = func(i, cnt int) int {
		if cnt > n {
			return 0
		}
		vis[i] = true
		ans := 0
		if cnt >= m {
			ans++
		}
		for j := 1; j < 10; j++ {
			x := cross[i][j]
			if !vis[j] && (x == 0 || vis[x]) {
				ans += dfs(j, cnt+1)
			}
		}
		vis[i] = false
		return ans
	}
	return dfs(1, 1)*4 + dfs(2, 1)*4 + dfs(5, 1)
}
```

### Rust

> 源码：[351 Android Unlock Patterns.rs](./351%20Android%20Unlock%20Patterns.rs)

```rust
// @desc see:https://leetcode.com/problems/android-unlock-patterns/description/

impl Solution {
    pub fn number_of_patterns(m: i32, n: i32) -> i32 {
        let mut res = 0;
        let mut visited = vec![vec![false; 3]; 3];
        Self::dfs(0, None, &mut visited, &mut res, m as usize, n as usize);
        res as i32
    }

    fn dfs(
        start: usize,
        prev: Option<(usize, usize)>,
        visited: &mut Vec<Vec<bool>>,
        all: &mut usize,
        m: usize,
        n: usize,
    ) {
        if start >= m {
            *all += 1;
        }
        if start == n {
            return;
        }
        if let Some((r, c)) = prev {
            for i in 0..3 {
                for j in 0..3 {
                    if !visited[i][j] {
                        if ((i == r && j + c == 2)
                            || (j == c && i + r == 2)
                            || (i + r == 2 && j + c == 2))
                            && !visited[(i + r) / 2][(j + c) / 2]
                        {
                            continue;
                        }
                        visited[i][j] = true;
                        Self::dfs(start + 1, Some((i, j)), visited, all, m, n);
                        visited[i][j] = false;
                    }
                }
            }
        } else {
            for i in 0..3 {
                for j in 0..3 {
                    visited[i][j] = true;
                    Self::dfs(start + 1, Some((i, j)), visited, all, m, n);
                    visited[i][j] = false;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #351](https://leetcode.cn/problems/android-unlock-patterns/description/) · [LeetCode #351](https://leetcode.com/problems/android-unlock-patterns/description/)。

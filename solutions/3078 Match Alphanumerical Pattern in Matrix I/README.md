# [3078. 矩阵中的字母数字模式匹配 I (Match Alphanumerical Pattern in Matrix I) 🔒](https://leetcode.cn/problems/match-alphanumerical-pattern-in-matrix-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/match-alphanumerical-pattern-in-matrix-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/) | 源码：[JavaScript](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.js) · [Go](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.go) · [Rust](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.rs)

## 题目描述

<p>给定一个二维整数矩阵&nbsp;<code>board</code>&nbsp;和一个二维字符矩阵&nbsp;<code>pattern</code>。其中&nbsp;<code>0 &lt;= board[r][c] &lt;= 9</code>&nbsp;并且&nbsp;<code>pattern</code>&nbsp;的每个元素是一个数字或一个小写英文字母。</p>

<p>你的任务是找到 <strong>匹配</strong>&nbsp;<code>board</code>&nbsp;的子矩阵&nbsp;<code>pattern</code>。</p>

<p>如果我们能用一些数字（每个 <strong>不同</strong> 的字母对应 <strong>不同</strong> 的数字）替换&nbsp;<code>pattern</code>&nbsp;中包含的字母使得结果矩阵与整数矩阵&nbsp;<code>part</code>&nbsp;相同，我们称整数矩阵&nbsp;<code>part</code>&nbsp;与&nbsp;<code>pattern</code>&nbsp;匹配。换句话说，</p>

<ul>
	<li>这两个矩阵具有相同的维数。</li>
	<li>如果&nbsp;<code>pattern[r][c]</code>&nbsp;是一个数字，那么&nbsp;<code>part[r][c]</code>&nbsp;必须是&nbsp;<strong>相同的</strong> 数字。</li>
	<li>如果&nbsp;<code>pattern[r][c]</code>&nbsp;是一个字母&nbsp;<code>x</code>：
	<ul>
		<li>对于每个&nbsp;<code>pattern[i][j] == x</code>，<code>part[i][j]</code>&nbsp;一定与 <code>part[r][c]</code>&nbsp;<strong>相同</strong>。</li>
		<li>对于每个&nbsp;<code>pattern[i][j] != x</code>，<code>part[i][j]</code>&nbsp;一定与 <code>part[r][c]</code>&nbsp;<strong>不同</strong>。<span style="display: none;"> </span></li>
	</ul>
	</li>
</ul>

<p>返回一个长度为<em>&nbsp;</em><code>2</code>&nbsp;的数组，包含匹配&nbsp;<code>pattern</code>&nbsp;的&nbsp;<code>board</code>&nbsp;的子矩阵左上角的行号和列号。如果有多个这样的子矩阵，返回行号更小的子矩阵。如果依然有多个，则返回列号更小的子矩阵。如果没有符合的答案，返回&nbsp;<code>[-1, -1]</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div style="display:flex; flex-wrap: wrap; align-items: flex-start; gap: 12px;">
<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">1</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">2</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">2</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">2</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">2</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">3</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">2</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">3</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">3</td>
		</tr>
	</tbody>
</table>

<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">a</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">b</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">b</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">b</td>
		</tr>
	</tbody>
</table>
</div>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">board = [[1,2,2],[2,2,3],[2,3,3]], pattern = ["ab","bb"]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0]</span></p>

<p><strong>解释：</strong>如果我们考虑这个映射：<code>"a" -&gt; 1</code> 并且&nbsp;<code>"b" -&gt; 2</code>；左上角为&nbsp;<code>(0,0)</code>&nbsp;的子矩阵与上面的矩阵中加粗的相匹配。</p>

<p>注意左上角为&nbsp;<code>(1,1)</code>&nbsp;的子矩阵同样匹配，但它在另一个之后出现，所以我们返回&nbsp;<code>[0,0]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div style="display:flex; flex-wrap: wrap; align-items: flex-start; gap: 12px;">
<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">1</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">1</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">2</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">3</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">3</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">4</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">6</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">6</td>
			<td style="padding: 5px 10px; border: 1px solid red; --darkreader-inline-border-top: #b30000; --darkreader-inline-border-right: #b30000; --darkreader-inline-border-bottom: #b30000; --darkreader-inline-border-left: #b30000;">6</td>
		</tr>
	</tbody>
</table>

<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">a</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">b</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">6</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">6</td>
		</tr>
	</tbody>
</table>
</div>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">board = [[1,1,2],[3,3,4],[6,6,6]], pattern = ["ab","66"]</span></p>

<p><strong>输出：</strong><span class="example-io">[1,1]</span></p>

<p><strong>解释：</strong>如果我们考虑这个映射：<code>"a" -&gt; 3</code>&nbsp;并且&nbsp;<code>"b" -&gt; 4</code>；左上角为&nbsp;<code>(1,1)</code>&nbsp;的子矩阵与上面的矩阵中加粗的匹配。</p>

<p>注意&nbsp;<code>"a"</code>&nbsp;和&nbsp;<code>"b"</code>&nbsp;对应的值必须不同，左上角为 <code>(1,0)</code>&nbsp;的子矩阵不匹配。因此，我们返回&nbsp;<code>[1,1]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div style="display:flex; flex-wrap: wrap; align-items: flex-start; gap: 12px;">
<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">1</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">2</td>
		</tr>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">2</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">1</td>
		</tr>
	</tbody>
</table>

<table border="1" cellspacing="3" style="border-collapse: separate; text-align: center;">
	<tbody>
		<tr>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">x</td>
			<td style="padding: 5px 10px; border: 1px solid black; --darkreader-inline-border-top: #8c8273; --darkreader-inline-border-right: #8c8273; --darkreader-inline-border-bottom: #8c8273; --darkreader-inline-border-left: #8c8273;">x</td>
		</tr>
	</tbody>
</table>
</div>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">board = [[1,2],[2,1]], pattern = ["xx"]</span></p>

<p><b>输出：</b><span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong>&nbsp;由于匹配子矩阵的值必须相同，因此不存在匹配。因此，我们返回&nbsp;<code>[-1,-1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= board.length &lt;= 50</code></li>
	<li><code>1 &lt;= board[i].length &lt;= 50</code></li>
	<li><code>0 &lt;= board[i][j] &lt;= 9</code></li>
	<li><code>1 &lt;= pattern.length &lt;= 50</code></li>
	<li><code>1 &lt;= pattern[i].length &lt;= 50</code></li>
	<li><code>pattern[i][j]</code> 表示为一个数字的字符串或一个小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 模式中的字母表示未知数字且须双向一致，数字则须相等。棋盘与模式都不超过 $50$，枚举对齐位置可行。
>
> 每个左上角用两张映射表检查字母与数字的一一对应，遇数字格直接比较。
>
> 按行优先枚举 $(i,j)$，第一次匹配成功即返回。

我们不妨记 $m$ 和 $n$ 分别为矩阵 $\textit{board}$ 的行数和列数，记 $r$ 和 $c$ 分别为矩阵 $\textit{pattern}$ 的行数和列数。

我们可以从小到大枚举矩阵 $\textit{board}$ 中的每一个可能的子矩阵的左上角位置 $(i, j)$，然后判断以 $(i, j)$ 为左上角的 $r \times c$ 的子矩阵是否与 $\textit{pattern}$ 匹配。如果找到了一个匹配的子矩阵，我们就返回 $(i, j)$。否则，我们返回 $(-1, -1)$。

时间复杂度 $O(mnrc)$，空间复杂度 $O(|\Sigma|)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{board}$ 的行数和列数，而 $r$ 和 $c$ 分别是矩阵 $\textit{pattern}$ 的行数和列数，而 $\Sigma$ 是字符集，本题中 $\Sigma$ 包括数字和小写字母，因此 $|\Sigma| \leq 36$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Letters in the pattern are unknown digits that must match both ways; digits must equal the board. Both matrices are at most $50$, so every alignment can be tried.
>
> Each top-left corner uses two maps to enforce a bijection between letters and digits, and compares numeric cells directly.
>
> We enumerate $(i,j)$ row-major and return the first match.

Let's denote $m$ and $n$ as the number of rows and columns in the matrix $\textit{board}$, and $r$ and $c$ as the number of rows and columns in the matrix $\textit{pattern}$.

We can enumerate each possible sub-matrix's top-left position $(i, j)$ in the $\textit{board}$ from small to large, and then determine whether the $r \times c$ sub-matrix with $(i, j)$ as the top-left corner matches $\textit{pattern}$. If we find a matching sub-matrix, we return $(i, j)$. Otherwise, we return $(-1, -1)$.

The time complexity is $O(mnrc)$, and the space complexity is $O(|\Sigma|)$, where $m$ and $n$ are the number of rows and columns in the matrix $\textit{board}$, and $r$ and $c$ are the number of rows and columns in the matrix $\textit{pattern}$, and $\Sigma$ is the character set. In this problem, $\Sigma$ includes numbers and lowercase letters, so $|\Sigma| \leq 36$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 board 与 pattern"]) --> A["按行优先枚举左上角位置 (i, j)"]
    A --> B["初始化字母↔数字双向映射表 d1, d2"]
    B --> C["逐格比对: 若为数字须直接相等, 若为字母须满足双向一致映射"]
    C --> D{"整个 r x c 区域全部匹配?"}
    D -->|"是"| Z(["立即返回 [i, j]"])
    D -->|"否"| E{"还有下一个左上角?"}
    E -->|"是"| A
    E -->|"否"| F(["无匹配返回 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3078 Match Alphanumerical Pattern in Matrix I.js](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/
 */

function findPattern(board, pattern) {
    const m = board.length;
    const n = board[0].length;
    const r = pattern.length;
    const c = pattern[0].length;
    const check = (i, j)=>{
        const d1 = Array(26).fill(-1);
        const d2 = Array(10).fill(-1);
        for(let a = 0; a < r; ++a){
            for(let b = 0; b < c; ++b){
                const x = i + a;
                const y = j + b;
                if (!isNaN(Number(pattern[a][b]))) {
                    const v = Number(pattern[a][b]);
                    if (v !== board[x][y]) {
                        return false;
                    }
                } else {
                    const v = pattern[a].charCodeAt(b) - 'a'.charCodeAt(0);
                    if (d1[v] !== -1 && d1[v] !== board[x][y]) {
                        return false;
                    }
                    if (d2[board[x][y]] !== -1 && d2[board[x][y]] !== v) {
                        return false;
                    }
                    d1[v] = board[x][y];
                    d2[board[x][y]] = v;
                }
            }
        }
        return true;
    };
    for(let i = 0; i < m - r + 1; ++i){
        for(let j = 0; j < n - c + 1; ++j){
            if (check(i, j)) {
                return [
                    i,
                    j
                ];
            }
        }
    }
    return [
        -1,
        -1
    ];
}
```

### Go

> 源码：[3078 Match Alphanumerical Pattern in Matrix I.go](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.go)

```go
// @desc see:https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/

func findPattern(board [][]int, pattern []string) []int {
	m, n := len(board), len(board[0])
	r, c := len(pattern), len(pattern[0])
	check := func(i, j int) bool {
		d1 := [26]int{}
		d2 := [10]int{}
		for a := 0; a < r; a++ {
			for b := 0; b < c; b++ {
				x, y := i+a, j+b
				if pattern[a][b] >= '0' && pattern[a][b] <= '9' {
					v := int(pattern[a][b] - '0')
					if v != board[x][y] {
						return false
					}
				} else {
					v := int(pattern[a][b] - 'a')
					if d1[v] > 0 && d1[v]-1 != board[x][y] {
						return false
					}
					if d2[board[x][y]] > 0 && d2[board[x][y]]-1 != v {
						return false
					}
					d1[v] = board[x][y] + 1
					d2[board[x][y]] = v + 1
				}
			}
		}
		return true
	}
	for i := 0; i < m-r+1; i++ {
		for j := 0; j < n-c+1; j++ {
			if check(i, j) {
				return []int{i, j}
			}
		}
	}
	return []int{-1, -1}
}
```

### Rust

> 源码：[3078 Match Alphanumerical Pattern in Matrix I.rs](./3078%20Match%20Alphanumerical%20Pattern%20in%20Matrix%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/

impl Solution {
    pub fn find_pattern(board: Vec<Vec<i32>>, pattern: Vec<String>) -> Vec<i32> {
        let m = board.len();
        let n = board[0].len();
        let r = pattern.len();
        let c = pattern[0].len();
        let pat: Vec<&[u8]> = pattern.iter().map(|s| s.as_bytes()).collect();
        let check = |i: usize, j: usize| -> bool {
            let mut d1 = [-1i32; 26];
            let mut d2 = [-1i32; 10];
            for a in 0..r {
                for b in 0..c {
                    let cell = board[i + a][j + b];
                    let ch = pat[a][b];
                    if ch.is_ascii_digit() {
                        if (ch - b'0') as i32 != cell {
                            return false;
                        }
                    } else {
                        let v = (ch - b'a') as usize;
                        let cu = cell as usize;
                        if d1[v] != -1 && d1[v] != cell {
                            return false;
                        }
                        if d2[cu] != -1 && d2[cu] != v as i32 {
                            return false;
                        }
                        d1[v] = cell;
                        d2[cu] = v as i32;
                    }
                }
            }
            true
        };
        for i in 0..=m - r {
            for j in 0..=n - c {
                if check(i, j) {
                    return vec![i as i32, j as i32];
                }
            }
        }
        vec![-1, -1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3078](https://leetcode.cn/problems/match-alphanumerical-pattern-in-matrix-i/description/) · [LeetCode #3078](https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/)。

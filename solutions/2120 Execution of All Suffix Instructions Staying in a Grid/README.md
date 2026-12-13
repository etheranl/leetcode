# [2120. 执行所有后缀指令 (Execution of All Suffix Instructions Staying in a Grid)](https://leetcode.cn/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/) | 源码：[JavaScript](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.js) · [Go](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.go) · [Rust](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.rs)

## 题目描述

<p>现有一个 <code>n x n</code> 大小的网格，左上角单元格坐标 <code>(0, 0)</code> ，右下角单元格坐标 <code>(n - 1, n - 1)</code> 。给你整数 <code>n</code> 和一个整数数组 <code>startPos</code> ，其中 <code>startPos = [start<sub>row</sub>, start<sub>col</sub>]</code> 表示机器人最开始在坐标为 <code>(start<sub>row</sub>, start<sub>col</sub>)</code> 的单元格上。</p>

<p>另给你一个长度为 <code>m</code> 、下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，其中 <code>s[i]</code> 是对机器人的第 <code>i</code> 条指令：<code>'L'</code>（向左移动），<code>'R'</code>（向右移动），<code>'U'</code>（向上移动）和 <code>'D'</code>（向下移动）。</p>

<p>机器人可以从 <code>s</code> 中的任一第 <code>i</code> 条指令开始执行。它将会逐条执行指令直到 <code>s</code> 的末尾，但在满足下述条件之一时，机器人将会停止：</p>

<ul>
	<li>下一条指令将会导致机器人移动到网格外。</li>
	<li>没有指令可以执行。</li>
</ul>

<p>返回一个长度为 <code>m</code> 的数组 <code>answer</code> ，其中 <code>answer[i]</code> 是机器人从第 <code>i</code>&nbsp;条指令 <strong>开始</strong>&nbsp;，可以执行的 <strong>指令数目</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1.png" style="width: 145px; height: 142px;" /></p>

<pre>
<strong>输入：</strong>n = 3, startPos = [0,1], s = "RRDDLU"
<strong>输出：</strong>[1,5,4,3,1,0]
<strong>解释：</strong>机器人从 startPos 出发，并从第 i 条指令开始执行：
- 0: "<em><strong>R</strong></em>RDDLU" 在移动到网格外之前，只能执行一条 "R" 指令。
- 1:  "<em><strong>RDDLU</strong></em>" 可以执行全部五条指令，机器人仍在网格内，最终到达 (0, 0) 。
- 2:   "<em><strong>DDLU</strong></em>" 可以执行全部四条指令，机器人仍在网格内，最终到达 (0, 0) 。
- 3:    "<em><strong>DLU</strong></em>" 可以执行全部三条指令，机器人仍在网格内，最终到达 (0, 0) 。
- 4:     "<em><strong>L</strong></em>U" 在移动到网格外之前，只能执行一条 "L" 指令。
- 5:      "U" 如果向上移动，将会移动到网格外。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/2.png" style="width: 106px; height: 103px;" /></p>

<pre>
<strong>输入：</strong>n = 2, startPos = [1,1], s = "LURD"
<strong>输出：</strong>[4,1,0,0]
<strong>解释：</strong>
- 0: "<em><strong>LURD</strong></em>"
- 1:  "<em><strong>U</strong></em>RD"
- 2:   "RD"
- 3:    "D"
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/3.png" style="width: 67px; height: 64px;" /></p>

<pre>
<strong>输入：</strong>n = 1, startPos = [0,0], s = "LRUD"
<strong>输出：</strong>[0,0,0,0]
<strong>解释：</strong>无论机器人从哪条指令开始执行，都会移动到网格外。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == s.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 500</code></li>
	<li><code>startPos.length == 2</code></li>
	<li><code>0 &lt;= start<sub>row</sub>, start<sub>col</sub> &lt; n</code></li>
	<li><code>s</code> 由 <code>'L'</code>、<code>'R'</code>、<code>'U'</code> 和 <code>'D'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个起始下标 $i$，需要从 $\textit{startPos}$ 执行指令后缀 $s[i:]$，直到越界或指令用尽，统计步数。指令长 $m\le 500$，对每个 $i$ 模拟剩余指令的总代价为 $O(m^2)$，可以接受。
>
> 格子有界，每一步由字符决定位移，越界即停。不同后缀的起点相同但路径不同，难以共享状态，直接双重循环即可。
>
> 外层枚举起点 $i$，内层从 $i$ 走到末尾并更新坐标，累加合法步数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each start index $i$ we execute the suffix $s[i:]$ from $\textit{startPos}$ until we leave the grid or run out of instructions. With $m\le 500$, simulating every suffix is $O(m^2)$ and acceptable.
>
> Moves are determined by the next character; leaving the $n\times n$ board stops the walk. Suffixes share a start cell but not a path, so there is little shared state to reuse.
>
> The outer loop picks $i$, the inner loop walks from $i$ to the end and counts in-bound steps.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格边长 n、起点 startPos 与指令串 s"]) --> A["外层枚举后缀起始下标 i = 0 到 m - 1"]
    A --> B["重置 (y, x) = startPos, 内层按 s[j] 移动坐标"]
    B --> C{"当前坐标 (y, x) 越界或指令耗尽?"}
    C -->|"否"| B
    C -->|"是"| D["记录当前后缀合法步数 j - i"]
    D --> E{"所有起始下标枚举完成?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回步数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2120 Execution of All Suffix Instructions Staying in a Grid.js](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/
 */

/**
 * @param {number} n
 * @param {number[]} startPos
 * @param {string} s
 * @return {number[]}
 */
function executeInstructions(n, startPos, s) {
    const m = s.length;
    const ans = new Array(m);
    for(let i = 0; i < m; i++){
        let [y, x] = startPos;
        let j;
        for(j = i; j < m; j++){
            const c = s[j];
            if (c === 'U') {
                y--;
            } else if (c === 'D') {
                y++;
            } else if (c === 'L') {
                x--;
            } else {
                x++;
            }
            if (y === -1 || y === n || x === -1 || x === n) {
                break;
            }
        }
        ans[i] = j - i;
    }
    return ans;
}
```

### Go

> 源码：[2120 Execution of All Suffix Instructions Staying in a Grid.go](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/

func executeInstructions(n int, startPos []int, s string) []int {
	m := len(s)
	mp := make(map[byte][]int)
	mp['L'] = []int{0, -1}
	mp['R'] = []int{0, 1}
	mp['U'] = []int{-1, 0}
	mp['D'] = []int{1, 0}
	ans := make([]int, m)
	for i := 0; i < m; i++ {
		x, y := startPos[0], startPos[1]
		t := 0
		for j := i; j < m; j++ {
			a, b := mp[s[j]][0], mp[s[j]][1]
			if 0 <= x+a && x+a < n && 0 <= y+b && y+b < n {
				x += a
				y += b
				t++
			} else {
				break
			}
		}
		ans[i] = t
	}
	return ans
}
```

### Rust

> 源码：[2120 Execution of All Suffix Instructions Staying in a Grid.rs](./2120%20Execution%20of%20All%20Suffix%20Instructions%20Staying%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/

impl Solution {
    pub fn execute_instructions(n: i32, start_pos: Vec<i32>, s: String) -> Vec<i32> {
        let s = s.as_bytes();
        let m = s.len();
        let mut ans = vec![0; m];
        for i in 0..m {
            let mut y = start_pos[0];
            let mut x = start_pos[1];
            let mut j = i;
            while j < m {
                match s[j] {
                    b'U' => {
                        y -= 1;
                    }
                    b'D' => {
                        y += 1;
                    }
                    b'L' => {
                        x -= 1;
                    }
                    _ => {
                        x += 1;
                    }
                }
                if y == -1 || y == n || x == -1 || x == n {
                    break;
                }
                j += 1;
            }
            ans[i] = (j - i) as i32;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2120](https://leetcode.cn/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/) · [LeetCode #2120](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/description/)。

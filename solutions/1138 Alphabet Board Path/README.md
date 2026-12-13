# [1138. 字母板上的路径 (Alphabet Board Path)](https://leetcode.cn/problems/alphabet-board-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/alphabet-board-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alphabet-board-path/description/) | 源码：[JavaScript](./1138%20Alphabet%20Board%20Path.js) · [Go](./1138%20Alphabet%20Board%20Path.go) · [Rust](./1138%20Alphabet%20Board%20Path.rs)

## 题目描述

<p>我们从一块字母板上的位置&nbsp;<code>(0, 0)</code>&nbsp;出发，该坐标对应的字符为&nbsp;<code>board[0][0]</code>。</p>

<p>在本题里，字母板为<code>board = ["abcde", "fghij", "klmno", "pqrst", "uvwxy", "z"]</code>，如下所示。</p>

<p><img alt="" src="./images/azboard.png" style="width: 300px;" /></p>

<p>我们可以按下面的指令规则行动：</p>

<ul>
	<li>如果方格存在，<code>'U'</code>&nbsp;意味着将我们的位置上移一行；</li>
	<li>如果方格存在，<code>'D'</code>&nbsp;意味着将我们的位置下移一行；</li>
	<li>如果方格存在，<code>'L'</code>&nbsp;意味着将我们的位置左移一列；</li>
	<li>如果方格存在，<code>'R'</code>&nbsp;意味着将我们的位置右移一列；</li>
	<li><code>'!'</code>&nbsp;会把在我们当前位置 <code>(r, c)</code> 的字符&nbsp;<code>board[r][c]</code>&nbsp;添加到答案中。</li>
</ul>

<p>（注意，字母板上只存在有字母的位置。）</p>

<p>返回指令序列，用最小的行动次数让答案和目标&nbsp;<code>target</code>&nbsp;相同。你可以返回任何达成目标的路径。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = "leet"
<strong>输出：</strong>"DDR!UURRR!!DDD!"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = "code"
<strong>输出：</strong>"RR!DDRR!UUL!R!"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length &lt;= 100</code></li>
	<li><code>target</code>&nbsp;仅含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 棋盘按字母行列排列，目标是从上一字母走到下一字母并输出路径。普通格子四向皆可，但 `z` 只有上方邻居，若先向下或向右可能走出棋盘。
>
> 对每步按「左、上、右、下」的次序移动：先消掉需要左移、上移的量，再右移、下移，从而在到达 `z` 之前先离开危险方向，最后追加 `!`。

从起点 $(0, 0)$ 出发，模拟每一步的移动，将每一步的移动结果拼接到答案中。注意移动的方向遵循“左、上、右、下”的顺序。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{target}$ 的长度，需要遍历字符串 $\textit{target}$ 中的每一个字符。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Letters sit on a $5$-column board; we walk from one letter to the next. Ordinary cells have four neighbors, but `z` has only an upward neighbor, so moving down or right first can leave the board.
>
> For each letter move in the order left, up, right, down: finish left/up before right/down, so we never step off at `z`, then append `!`.

Starting from the origin point $(0, 0)$, simulate each step of the movement, appending the result of each step to the answer. Note that the direction of movement follows the order "left, up, right, down".

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string target, as each character in the string target needs to be traversed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标字符串 target"]) --> A["初始化坐标 (0,0) 与路径字符串"]
    A --> B["遍历字符并计算目标行列 (r, c)"]
    B --> C["先向左、向上移动避开 z 格子越界"]
    C --> D["再向右、向下移动到目标格子"]
    D --> E["追加字符 ! 并更新当前坐标"]
    E --> F{"遍历完 target?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回完整操作路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1138 Alphabet Board Path.js](./1138%20Alphabet%20Board%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alphabet-board-path/description/
 */

/**
 * @param {string} target
 * @return {string}
 */
var alphabetBoardPath = function(target) {
  let path = '';
  let row = 0;
  let col = 0;

  for (const char of target) {
    const code = char.charCodeAt(0) - 97;
    const targetRow = Math.floor(code / 5);
    const targetCol = code % 5;

    while (row > targetRow) path += 'U', row--;
    while (col > targetCol) path += 'L', col--;
    while (row < targetRow) path += 'D', row++;
    while (col < targetCol) path += 'R', col++;

    path += '!';
  }

  return path;
};
```

### Go

> 源码：[1138 Alphabet Board Path.go](./1138%20Alphabet%20Board%20Path.go)

```go
// @desc see:https://leetcode.com/problems/alphabet-board-path/description/

func alphabetBoardPath(target string) string {
	ans := []byte{}
	var i, j int
	for _, c := range target {
		v := int(c - 'a')
		x, y := v/5, v%5
		for j > y {
			j--
			ans = append(ans, 'L')
		}
		for i > x {
			i--
			ans = append(ans, 'U')
		}
		for j < y {
			j++
			ans = append(ans, 'R')
		}
		for i < x {
			i++
			ans = append(ans, 'D')
		}
		ans = append(ans, '!')
	}
	return string(ans)
}
```

### Rust

> 源码：[1138 Alphabet Board Path.rs](./1138%20Alphabet%20Board%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/alphabet-board-path/description/

use std::iter;

impl Solution {
    pub fn alphabet_board_path(target: String) -> String {
        let mut result = String::new();
        let mut prev = 0;

        for c in target.bytes() {
            let c = c - b'a';
            let prev_row = usize::from(prev / 5);
            let prev_column = usize::from(prev % 5);
            let row = usize::from(c / 5);
            let column = usize::from(c % 5);

            if prev_row < row {
                if prev_column < column {
                    result.extend(iter::repeat_n('R', column - prev_column));
                } else {
                    result.extend(iter::repeat_n('L', prev_column - column));
                }

                result.extend(iter::repeat_n('D', row - prev_row));
            } else {
                result.extend(iter::repeat_n('U', prev_row - row));

                if prev_column < column {
                    result.extend(iter::repeat_n('R', column - prev_column));
                } else {
                    result.extend(iter::repeat_n('L', prev_column - column));
                }
            }

            result.push('!');

            prev = c;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1138](https://leetcode.cn/problems/alphabet-board-path/description/) · [LeetCode #1138](https://leetcode.com/problems/alphabet-board-path/description/)。

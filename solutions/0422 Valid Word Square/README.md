# [422. 有效的单词方块 (Valid Word Square) 🔒](https://leetcode.cn/problems/valid-word-square/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-word-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-word-square/description/) | 源码：[JavaScript](./422%20Valid%20Word%20Square.js) · [Go](./422%20Valid%20Word%20Square.go) · [Rust](./422%20Valid%20Word%20Square.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>，如果它能形成一个有效的<strong> 单词方块 </strong>，则返回 <code>true</code> <em>。</em></p>

<p>有效的单词方块是指此由字符串数组组成的文字方块的&nbsp;第 <code>k</code> 行 和&nbsp;第 <code>k</code> 列所显示的字符串完全相同，其中 <code>0 &lt;= k &lt; max(numRows, numColumns)</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/validsq1-grid.jpg" style="width: 333px; height: 333px;" />
<pre>
<strong>输入:</strong> words = ["abcd","bnrt","crmy","dtye"]
<strong>输出:</strong> true
<strong>解释:</strong>
第 1 行和第 1 列都读作 "abcd"。
第 2 行和第 2 列都读作 "bnrt"。
第 3 行和第 3 列都读作 "crmy"。
第 4 行和第 4 列都读作 "dtye"。
因此，它构成了一个有效的单词方块。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/validsq2-grid.jpg" style="width: 333px; height: 333px;" />
<pre>
<strong>输入:</strong> words = ["abcd","bnrt","crm","dt"]
<strong>输出:</strong> true
<strong>解释:</strong>
第 1 行和第 1 列都读作 "abcd"。
第 2 行和第 2 列都读作 "bnrt"。
第 3 行和第 3 列都读作 "crm"。
第 4 行和第 4 列都读作 "dt"。
因此，它构成了一个有效的单词方块。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/validsq3-grid.jpg" style="width: 333px; height: 333px;" />
<pre>
<strong>输入:</strong> words = ["ball","area","read","lady"]
<strong>输出:</strong> false
<strong>解释:</strong>
第 3 行读作 "read" 而第 3 列读作 "lead"。
因此，它不构成一个有效的单词方块。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 500</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 500</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历检查

> **思考**
>
> 单词方块要求第 $i$ 行第 $j$ 列等于第 $j$ 行第 $i$ 列。行长可以不同，先构造转置再比较会遇到缺列。
>
> 按格检查 $\textit{words}[i][j]$ 与 $\textit{words}[j][i]$，任一下标越界或字符不同即不成立。
>
> 越界与 $\textit{words}[j][i]$ 不存在应当作失败，这正是「列看过去不是同一个单词」的含义。

我们观察发现，只要不满足 $\textit{words}[i][j] = \textit{words}[j][i]$，就可以直接返回 `false`。

因此，我们只需要遍历每一行，然后检查每一行是否满足 $\textit{words}[i][j] = \textit{words}[j][i]$ 即可。注意，如果下标越界，也直接返回 `false`。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution 1: Iterative Check

> **Thinking**
>
> A word square needs $\textit{words}[i][j]=\textit{words}[j][i]$. Rows may have unequal lengths, so building a transpose first trips over missing columns.
>
> Check each character against $\textit{words}[j][i]$; any out-of-range index or mismatch fails.
>
> A missing $\textit{words}[j][i]$ is a failure: that is exactly a column that does not spell the same word.

We observe that if $\textit{words}[i][j] \neq \textit{words}[j][i]$, we can directly return `false`.

Therefore, we only need to iterate through each row, and then check whether each row satisfies $\textit{words}[i][j] = \textit{words}[j][i]$. Note that if the index is out of bounds, we also directly return `false`.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["外层循环遍历行下标 i"]
    A --> B["内层循环遍历列下标 j"]
    B --> C{"j ≥ 行数 或 i ≥ words[j] 长度?"}
    C -->|"是"| Z(["返回 false"])
    C -->|"否"| D{"words[i][j] ≠ words[j][i]?"}
    D -->|"是"| Z
    D -->|"否"| B
    B -->|"所有行列校验通过"| E(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[422 Valid Word Square.js](./422%20Valid%20Word%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-word-square/description/
 */

function validWordSquare(words) {
    const m = words.length;
    for(let i = 0; i < m; ++i){
        const n = words[i].length;
        for(let j = 0; j < n; ++j){
            if (j >= m || i >= words[j].length || words[i][j] !== words[j][i]) {
                return false;
            }
        }
    }
    return true;
}
```

### Go

> 源码：[422 Valid Word Square.go](./422%20Valid%20Word%20Square.go)

```go
// @desc see:https://leetcode.com/problems/valid-word-square/description/

func validWordSquare(words []string) bool {
	m := len(words)
	for i, w := range words {
		for j := range w {
			if j >= m || i >= len(words[j]) || w[j] != words[j][i] {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[422 Valid Word Square.rs](./422%20Valid%20Word%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-word-square/description/

impl Solution {
    pub fn valid_word_square(words: Vec<String>) -> bool {
        let n = words.len();
        for i in 0..n {
            let m = words[i].len();
            if m > n {
                return false;
            }
        }
        let mut a: Vec<Vec<u8>> = vec![vec![0; n]; n];
        for i in 0..n {
            for (j, b) in words[i].bytes().enumerate() {
                a[i][j] = b;
            }
        }
        for i in 0..n {
            for j in 0..n {
                if a[i][j] != a[j][i] {
                    return false;
                }
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #422](https://leetcode.cn/problems/valid-word-square/description/) · [LeetCode #422](https://leetcode.com/problems/valid-word-square/description/)。

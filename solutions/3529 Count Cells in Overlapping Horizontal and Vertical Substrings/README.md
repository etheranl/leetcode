# [3529. 统计水平子串和垂直子串重叠格子的数目 (Count Cells in Overlapping Horizontal and Vertical Substrings)](https://leetcode.cn/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`矩阵`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/) | 源码：[JavaScript](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.js) · [Go](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.go) · [Rust](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.rs)

## 题目描述

<p>给你一个由字符组成的 <code>m x n</code> 矩阵 <code>grid</code> 和一个字符串 <code>pattern</code>。</p>

<p><strong data-end="264" data-start="240">水平子串</strong> 是从左到右的一段连续字符序列。如果子串到达了某行的末尾，它将换行并从下一行的第一个字符继续。<strong>不会&nbsp;</strong>从最后一行回到第一行。</p>

<p><strong data-end="484" data-start="462">垂直子串</strong> 是从上到下的一段连续字符序列。如果子串到达了某列的底部，它将换列并从下一列的第一个字符继续。<strong>不会&nbsp;</strong>从最后一列回到第一列。</p>

<p>请统计矩阵中满足以下条件的单元格数量：</p>

<ul>
	<li>该单元格必须属于 <strong>至少</strong>&nbsp;一个等于 <code>pattern</code>&nbsp;的水平子串，且属于 <strong>至少</strong> 一个等于 <code>pattern</code>&nbsp;的垂直子串。</li>
</ul>

<p>返回满足条件的单元格数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/1745660164-PjoTAy-gridtwosubstringsdrawio.png" style="width: 150px; height: 187px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["a","a","c","c"],["b","b","b","c"],["a","a","b","a"],["c","a","a","c"],["a","a","b","a"]], pattern = "abaca"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>"abaca"</code> 作为一个水平子串（蓝色）和一个垂直子串（红色）各出现一次，并在一个单元格（紫色）处相交。</p>
</div>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/1745660201-bMoajW-gridexample2fixeddrawio.png" style="width: 150px; height: 150px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["c","a","a","a"],["a","a","b","a"],["b","b","a","a"],["a","a","b","a"]], pattern = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>上述被标记的单元格都同时属于至少一个&nbsp;<code>"aba"</code> 的水平和垂直子串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["a"]], pattern = "a"</span></p>

<p><strong>输出：</strong> 1</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= pattern.length &lt;= m * n</code></li>
	<li><code>grid</code> 和 <code>pattern</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 水平与垂直展开后的串长为 $mn \le 10^5$，暴力在格子上滑动 $\textit{pattern}$ 过慢。单元格须同时落在一次水平匹配与一次垂直匹配中。
>
> 将网格按行拼接、按列拼接，分别做 KMP（或 Z 函数）标记匹配覆盖的位置，映射回格子后取交集计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The flattened horizontal and vertical strings have length $mn \le 10^5$, so sliding $\textit{pattern}$ on the grid is too slow. A cell must belong to at least one horizontal match and one vertical match.
>
> Concatenate rows and columns, mark coverage with KMP (or the Z algorithm), map hits back to cells, and count the intersection.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符网格 grid 与 pattern"]) --> A["分别按行与按列展开拼接为两个长串"]
    A --> B["对水平串运行 KMP 标记匹配覆盖区"]
    B --> C["对垂直串运行 KMP 标记匹配覆盖区"]
    C --> D["映射回二维坐标求水平与垂直覆盖交集"]
    D --> Z(["返回重叠格子总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3529 Count Cells in Overlapping Horizontal and Vertical Substrings.js](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/
 */

/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function(grid, pattern) {
  const m = grid.length;
  const n = grid[0].length;
  const total = m * n;
  const p = pattern.length;
  const buf = new Uint8Array(p + 1 + total);
  for (let i = 0; i < p; i++) buf[i] = pattern.charCodeAt(i);
  buf[p] = 0;

  const markMatches = (horizontal) => {
    let idx = p + 1;
    if (horizontal) {
      for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) buf[idx++] = grid[r][c].charCodeAt(0);
      }
    } else {
      for (let c = 0; c < n; c++) {
        for (let r = 0; r < m; r++) buf[idx++] = grid[r][c].charCodeAt(0);
      }
    }

    const len = buf.length;
    const z = new Int32Array(len);
    for (let i = 1, l = 0, r = 0; i < len; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < len && buf[z[i]] === buf[i + z[i]]) z[i]++;
      if (i + z[i] - 1 > r) {
        l = i;
        r = i + z[i] - 1;
      }
    }

    const marked = new Uint8Array(total);
    let curr = 0;
    const offset = p + 1;
    for (let i = offset; i < len; i++) {
      if (z[i] < p) continue;
      const start = i - offset;
      if (curr < start) curr = start;
      const end = start + p;
      while (curr < end) marked[curr++] = 1;
    }
    return marked;
  };

  const hMark = markMatches(true);
  const vMark = markMatches(false);
  let ans = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (hMark[r * n + c] && vMark[c * m + r]) ans++;
    }
  }
  return ans;
};
```

### Go

> 源码：[3529 Count Cells in Overlapping Horizontal and Vertical Substrings.go](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/

import "slices"
func calcPi(pattern string) []int {
	pi := make([]int, len(pattern))
	match := 0
	for i := 1; i < len(pi); i++ {
		b := pattern[i]
		for match > 0 && pattern[match] != b {
			match = pi[match-1]
		}
		if pattern[match] == b {
			match++
		}
		pi[i] = match
	}
	return pi
}

func kmpSearch(text []byte, pattern string, pi []int) []int {
	match := 0
	n := len(text)
	diff := make([]int, n+1)
	for i, b := range text {
		for match > 0 && pattern[match] != b {
			match = pi[match-1]
		}
		if pattern[match] == b {
			match++
		}
		if match == len(pi) {
			diff[i-len(pi)+1]++
			diff[i+1]--
			match = pi[match-1]
		}
	}
	for i := 1; i < n; i++ {
		diff[i] += diff[i-1]
	}
	return diff[:n]
}

func countCells(grid [][]byte, pattern string) (ans int) {
	hText := slices.Concat(grid...)
	m, n := len(grid), len(grid[0])
	vText := make([]byte, 0, m*n)
	for j := range n {
		for _, row := range grid {
			vText = append(vText, row[j])
		}
	}

	pi := calcPi(pattern)
	inPatternH := kmpSearch(hText, pattern, pi)
	inPatternV := kmpSearch(vText, pattern, pi)

	for i, x := range inPatternH {
		if x > 0 && inPatternV[i%n*m+i/n] > 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3529 Count Cells in Overlapping Horizontal and Vertical Substrings.rs](./3529%20Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/

impl Solution {
    pub fn count_cells(grid: Vec<Vec<char>>, pattern: String) -> i32 {
        fn calc_pi(pat: &[u8]) -> Vec<usize> {
            let mut pi = vec![0usize; pat.len()];
            let mut m = 0usize;
            for i in 1..pat.len() {
                let b = pat[i];
                while m > 0 && pat[m] != b {
                    m = pi[m - 1];
                }
                if pat[m] == b {
                    m += 1;
                }
                pi[i] = m;
            }
            pi
        }

        fn kmp_search(text: &[u8], pat: &[u8], pi: &[usize]) -> Vec<i32> {
            let n = text.len();
            let mut diff = vec![0i32; n + 1];
            let mut m = 0usize;
            for (i, &b) in text.iter().enumerate() {
                while m > 0 && pat[m] != b {
                    m = pi[m - 1];
                }
                if pat[m] == b {
                    m += 1;
                }
                if m == pi.len() {
                    diff[i + 1 - pi.len()] += 1;
                    diff[i + 1] -= 1;
                    m = pi[m - 1];
                }
            }
            for i in 1..n {
                diff[i] += diff[i - 1];
            }
            diff.truncate(n);
            diff
        }

        let m = grid.len();
        let n = grid[0].len();
        let mut h_text = Vec::with_capacity(m * n);
        for row in &grid {
            for &ch in row {
                h_text.push(ch as u8);
            }
        }
        let mut v_text = Vec::with_capacity(m * n);
        for j in 0..n {
            for row in &grid {
                v_text.push(row[j] as u8);
            }
        }

        let pat = pattern.as_bytes();
        let pi = calc_pi(pat);
        let in_h = kmp_search(&h_text, pat, &pi);
        let in_v = kmp_search(&v_text, pat, &pi);

        let mut ans = 0i32;
        for i in 0..(m * n) {
            if in_h[i] > 0 && in_v[(i % n) * m + (i / n)] > 0 {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3529](https://leetcode.cn/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/) · [LeetCode #3529](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/)。

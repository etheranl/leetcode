# [531. 孤独像素 I (Lonely Pixel I) 🔒](https://leetcode.cn/problems/lonely-pixel-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/lonely-pixel-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lonely-pixel-i/description/) | 源码：[JavaScript](./531%20Lonely%20Pixel%20I.js) · [Go](./531%20Lonely%20Pixel%20I.go) · [Rust](./531%20Lonely%20Pixel%20I.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的图像 <code>picture</code> ，图像由黑白像素组成，<code>'B'</code> 表示黑色像素，<code>'W'</code> 表示白色像素，请你统计并返回图像中 <strong>黑色</strong> 孤独像素的数量。</p>

<p><strong>黑色孤独像素</strong> 的定义为：如果黑色像素 <code>'B'</code> 所在的同一行和同一列不存在其他黑色像素，那么这个黑色像素就是黑色孤独像素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pixel1.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>picture = [["W","W","B"],["W","B","W"],["B","W","W"]]
<strong>输出：</strong>3
<strong>解释：</strong>全部三个 'B' 都是黑色的孤独像素
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/pixel2.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>picture = [["B","B","B"],["B","B","W"],["B","B","B"]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m ==&nbsp;picture.length</code></li>
	<li><code>n ==&nbsp;picture[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>picture[i][j]</code> 为 <code>'W'</code> 或 <code>'B'</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 孤独黑像素要求其所在行、列都只有这一个 `B`。对每个 `B` 再扫一行一列是 $O(mn(m+n))$，偏慢。
>
> 先统计每行每列的 `B` 个数，再扫一遍：若格子是 `B` 且行列计数均为 $1$，则计入答案。两遍扫描，时间为 $O(mn)$。

根据题目描述，我们需要统计每一行和每一列的黑色像素数量，分别记录在数组 $\textit{rows}$ 和 $\textit{cols}$ 中。然后我们遍历每一个黑色像素，检查其所在的行和列是否只有一个黑色像素，如果是则将答案加一。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> A lonely black pixel is the only `B` in its row and column. Rechecking the row and column for every `B` is $O(mn(m+n))$.
>
> Count `B`s per row and column first, then scan again: a `B` whose both counts are $1$ is lonely. Two passes, $O(mn)$ time.

According to the problem description, we need to count the number of black pixels in each row and column, which are recorded in the arrays `rows` and `cols` respectively. Then we traverse each black pixel, check whether there is only one black pixel in its row and column. If so, we increment the answer by one.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of rows and columns in the matrix respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入像素矩阵 picture"]) --> A["首次遍历统计每行与每列 B 数量 rows[i], cols[j]"]
    A --> B["二次遍历每个格子 (i, j)"]
    B --> C{"picture[i][j] == B 且 rows[i] == 1 且 cols[j] == 1?"}
    C -->|"是"| D["孤独像素计数器 ans 加 1"]
    C -->|"否"| B
    D --> Z(["扫描结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[531 Lonely Pixel I.js](./531%20Lonely%20Pixel%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lonely-pixel-i/description/
 */

function findLonelyPixel(picture) {
    const m = picture.length;
    const n = picture[0].length;
    const rows = Array(m).fill(0);
    const cols = Array(n).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B') {
                ++rows[i];
                ++cols[j];
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B' && rows[i] === 1 && cols[j] === 1) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[531 Lonely Pixel I.go](./531%20Lonely%20Pixel%20I.go)

```go
// @desc see:https://leetcode.com/problems/lonely-pixel-i/description/

func findLonelyPixel(picture [][]byte) (ans int) {
	rows := make([]int, len(picture))
	cols := make([]int, len(picture[0]))
	for i, row := range picture {
		for j, x := range row {
			if x == 'B' {
				rows[i]++
				cols[j]++
			}
		}
	}
	for i, row := range picture {
		for j, x := range row {
			if x == 'B' && rows[i] == 1 && cols[j] == 1 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[531 Lonely Pixel I.rs](./531%20Lonely%20Pixel%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/lonely-pixel-i/description/

impl Solution {
    pub fn find_lonely_pixel(pictures: Vec<Vec<char>>) -> i32 {
        let n = pictures.len();
        let m = pictures[0].len();
        let mut rows = vec![0; n];
        let mut cols = vec![0; m];
        for i in 0..n {
            for j in 0..m {
                if pictures[i][j] == 'B' {
                    rows[i] += 1;
                    cols[j] += 1;
                }
            }
        }
        let mut res = 0;
        for i in 0..n {
            for j in 0..m {
                if pictures[i][j] == 'B' && rows[i] == 1 && cols[j] == 1 {
                    res += 1;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #531](https://leetcode.cn/problems/lonely-pixel-i/description/) · [LeetCode #531](https://leetcode.com/problems/lonely-pixel-i/description/)。

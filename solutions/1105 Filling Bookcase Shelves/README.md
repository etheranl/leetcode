# [1105. 填充书架 (Filling Bookcase Shelves)](https://leetcode.cn/problems/filling-bookcase-shelves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/filling-bookcase-shelves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/filling-bookcase-shelves/description/) | 源码：[JavaScript](./1105%20Filling%20Bookcase%20Shelves.js) · [Go](./1105%20Filling%20Bookcase%20Shelves.go) · [Rust](./1105%20Filling%20Bookcase%20Shelves.rs)

## 题目描述

<p>给定一个数组 <code>books</code> ，其中&nbsp;<code>books[i] = [thickness<sub>i</sub>, height<sub>i</sub>]</code>&nbsp;表示第 <code>i</code> 本书的厚度和高度。你也会得到一个整数 <code>shelfWidth</code> 。</p>

<p><strong>按顺序</strong>&nbsp;将这些书摆放到总宽度为 <code>shelfWidth</code> 的书架上。</p>

<p>先选几本书放在书架上（它们的厚度之和小于等于书架的宽度 <code>shelfWidth</code> ），然后再建一层书架。重复这个过程，直到把所有的书都放在书架上。</p>

<p>需要注意的是，在上述过程的每个步骤中，<strong>摆放书的顺序与给定图书数组 </strong><code>books</code><strong> 顺序相同</strong>。</p>

<ul>
	<li>例如，如果这里有 5 本书，那么可能的一种摆放情况是：第一和第二本书放在第一层书架上，第三本书放在第二层书架上，第四和第五本书放在最后一层书架上。</li>
</ul>

<p>每一层所摆放的书的最大高度就是这一层书架的层高，书架整体的高度为各层高之和。</p>

<p>以这种方式布置书架，返回书架整体可能的最小高度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/shelves.png" style="width: 337px; height: 500px;" /></p>

<pre>
<strong>输入：</strong>books = [[1,1],[2,3],[2,3],[1,1],[1,1],[1,1],[1,2]], shelfWidth = 4
<strong>输出：</strong>6
<strong>解释：</strong>
3 层书架的高度和为 1 + 3 + 2 = 6 。
第 2 本书不必放在第一层书架上。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> books = [[1,3],[2,4],[3,2]], shelfWidth = 6
<strong>输出:</strong> 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= books.length &lt;= 1000</code></li>
	<li><code>1 &lt;= thickness<sub>i</sub>&nbsp;&lt;= shelfWidth &lt;= 1000</code></li>
	<li><code>1 &lt;= height<sub>i</sub>&nbsp;&lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每本书可单独开一层，或与前面若干本同层，决策随层划分指数增长。 $n\le 1000$，可用 $O(n^2)$ 动态规划。
>
> 令 $f[i]$ 为摆放前 $i$ 本书的最小总高度。最后一层以 $\textit{books}[i-1]$ 结尾，自后向前扩张同层书籍并累加宽度，一旦超过 $\textit{shelfWidth}$ 即可停止；层高取这些书的最大高度，再接上 $f[j-1]$。从后往前枚举同时保证宽度单调增加。

我们定义 $f[i]$ 表示前 $i$ 本书摆放的最小高度，初始时 $f[0] = 0$，答案为 $f[n]$。

考虑 $f[i]$，最后一本书为 $\textit{books}[i - 1]$，其厚度为 $w$，高度为 $h$。

- 如果这本书单独摆放在新的一层，那么有 $f[i] = f[i - 1] + h$；
- 如果这本书可以与前面的最后几本书摆放在同一层，我们从后往前枚举同一层的第一本书 $\textit{boos}[j-1]$，其中 $j \in [1, i - 1]$，将书的厚度累积到 $w$，如果 $w \gt \textit{shelfWidth}$，说明此时的 $\textit{books}[j-1]$ 已经无法与 $\textit{books}[i-1]$ 摆放在同一层，停止枚举；否则我们更新当前层的最大高度 $h = \max(h, \textit{books}[j-1][1])$，那么此时有 $f[i] = \min(f[i], f[j - 1] + h)$。

最终的答案即为 $f[n]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{books}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each book may start a new shelf or share one with a prefix of earlier books; the partition count grows exponentially. With $n\le 1000$, an $O(n^2)$ DP fits.
>
> Let $f[i]$ be the minimum height for the first $i$ books. The last shelf ends at $\textit{books}[i-1]$; extend it backward, accumulating width, and stop once it exceeds $\textit{shelfWidth}$. The shelf height is the max book height on that shelf, added to $f[j-1]$. Scanning backward keeps width monotonic.

We define $f[i]$ as the minimum height for placing the first $i$ books, initially $f[0] = 0$, and the answer is $f[n]$.

Consider $f[i]$, the last book is $\textit{books}[i - 1]$, its thickness is $w$, and its height is $h$.

- If this book is placed on a new layer alone, then $f[i] = f[i - 1] + h$;
- If this book can be placed on the same layer with the last few books in front, we enumerate the first book $\textit{books}[j-1]$ on the same layer from back to front, where $j \in [1, i - 1]$, accumulate the thickness of the book to $w$, if $w > \textit{shelfWidth}$, it means that $\textit{books}[j-1]$ can no longer be placed on the same layer with $\textit{books}[i-1]$, stop enumeration; otherwise, we update the maximum height $h = \max(h, \textit{books}[j-1][1])$ of the current layer, then $f[i] = \min(f[i], f[j - 1] + h)$.

The final answer is $f[n]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{books}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 books 与 shelfWidth"]) --> A["设 f[i] 为前 i 本书最小高度，f[0] = 0"]
    A --> B["枚举最后一本 i = 1..n，先单独成层 f[i] = f[i - 1] + h"]
    B --> C["自 i - 1 向前枚举 j 尝试合入同层并累加宽度 w"]
    C --> D{"w 大于 shelfWidth?"}
    D -->|"是"| E["停止向前扩张，进入下一 i"]
    D -->|"否"| F["更新层最大高度 h 与 f[i] = min(f[i], f[j - 1] + h)"]
    F --> C
    E --> B
    B -->|"完成"| Z(["返回 f[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1105 Filling Bookcase Shelves.js](./1105%20Filling%20Bookcase%20Shelves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/filling-bookcase-shelves/description/
 */

/**
 * @param {number[][]} books
 * @param {number} shelfWidth
 * @return {number}
 */
function minHeightShelves(books, shelfWidth) {
    const n = books.length;
    const f = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        let [w, h] = books[i - 1];
        f[i] = f[i - 1] + h;
        for(let j = i - 1; j > 0; --j){
            w += books[j - 1][0];
            if (w > shelfWidth) {
                break;
            }
            h = Math.max(h, books[j - 1][1]);
            f[i] = Math.min(f[i], f[j - 1] + h);
        }
    }
    return f[n];
}
```

### Go

> 源码：[1105 Filling Bookcase Shelves.go](./1105%20Filling%20Bookcase%20Shelves.go)

```go
// @desc see:https://leetcode.com/problems/filling-bookcase-shelves/description/

func minHeightShelves(books [][]int, shelfWidth int) int {
	n := len(books)
	f := make([]int, n+1)
	for i := 1; i <= n; i++ {
		w, h := books[i-1][0], books[i-1][1]
		f[i] = f[i-1] + h
		for j := i - 1; j > 0; j-- {
			w += books[j-1][0]
			if w > shelfWidth {
				break
			}
			h = max(h, books[j-1][1])
			f[i] = min(f[i], f[j-1]+h)
		}
	}
	return f[n]
}
```

### Rust

> 源码：[1105 Filling Bookcase Shelves.rs](./1105%20Filling%20Bookcase%20Shelves.rs)

```rust
// @desc see:https://leetcode.com/problems/filling-bookcase-shelves/description/

impl Solution {
    pub fn min_height_shelves(books: Vec<Vec<i32>>, shelf_width: i32) -> i32 {
        let books = books
            .into_iter()
            .map(|book| {
                let [thickness, height] = book.try_into().ok().unwrap();

                (thickness.cast_unsigned(), height.cast_unsigned())
            })
            .collect::<Vec<_>>();

        let shelf_width = shelf_width.cast_unsigned();
        let mut cache = Vec::with_capacity(books.len());
        let mut result = 0;

        for &(thickness, height) in &books {
            let mut level_width = thickness;
            let mut level_height = height;
            let mut min_height = result + level_height;

            for (&bottom_height, &(thickness, height)) in cache.iter().zip(&books).rev() {
                level_width += thickness;

                if level_width <= shelf_width {
                    level_height = level_height.max(height);
                    min_height = min_height.min(bottom_height + level_height);
                } else {
                    break;
                }
            }

            cache.push(result);
            result = min_height;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1105](https://leetcode.cn/problems/filling-bookcase-shelves/description/) · [LeetCode #1105](https://leetcode.com/problems/filling-bookcase-shelves/description/)。

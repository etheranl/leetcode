# [1240. 铺瓷砖 (Tiling a Rectangle with the Fewest Squares)](https://leetcode.cn/problems/tiling-a-rectangle-with-the-fewest-squares/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/tiling-a-rectangle-with-the-fewest-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/description/) | 源码：[JavaScript](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.js) · [Go](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.go) · [Rust](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.rs)

## 题目描述

<p>给定一个大小为&nbsp;<code>n</code>&nbsp;x&nbsp;<code>m</code>&nbsp;的长方形，返回贴满矩形所需的整数边正方形的最小数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_11_1592.png" style="height: 106px; width: 154px;" /></p>

<pre>
<strong>输入：</strong>n = 2, m = 3
<strong>输出：</strong>3
<code><strong>解释：</strong>需要<strong> </strong>3</code> 个正方形来覆盖长方形。
<code>     2</code> 个 <code>1x1 的正方形</code>
<code>     1</code> 个 <code>2x2 的正方形</code></pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_22_1592.png" style="height: 126px; width: 224px;" /></p>

<pre>
<strong>输入：</strong>n = 5, m = 8
<strong>输出：</strong>5
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/sample_33_1592.png" style="height: 189px; width: 224px;" /></p>

<pre>
<strong>输入：</strong>n = 11, m = 13
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 13</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归回溯 + 状态压缩

> **思考**
>
> 用尽量少的正方形铺满 $n\times m$ 矩形， $n,m \le 13$，状态可用每行一个比特掩码表示占用。朴素切分方案过多，但可用已用块数剪枝。
>
> 按行优先扫描第一个空格，枚举从该格能放下的边长，写入 $\textit{filled}$ 后递归下一空位；回溯时异或清除。若当前块数已不优于已知答案则停止。状态压缩使「是否占用」成为位运算，回溯保证覆盖完整。

我们可以按位置进行递归回溯，过程中我们用一个变量 $t$ 记录当前使用的瓷砖数。

- 如果 $j = m$，即第 $i$ 行已经被完全填充，则递归到下一行，即 $(i + 1, 0)$。
- 如果 $i = n$，则表示所有位置都已经被填充，我们更新答案并返回。
- 如果当前位置 $(i, j)$ 已经被填充，则直接递归到下一个位置 $(i, j + 1)$。
- 否则，我们枚举当前位置 $(i, j)$ 可以填充的最大正方形的边长 $w$，并将当前位置 $(i, j)$ 到 $(i + w - 1, j + w - 1)$ 的位置全部填充，然后递归到下一个位置 $(i, j + w)$。在回溯时，我们需要将当前位置 $(i, j)$ 到 $(i + w - 1, j + w - 1)$ 的位置全部清空。

由于每个位置只有两种状态：填充或者未填充，因此我们可以使用一个整数来表示当前位置的状态。我们使用一个长度为 $n$ 的整数数组 $\textit{filled}$，其中 $\textit{filled}[i]$ 表示第 $i$ 行的状态。如果 $\textit{filled}[i]$ 的第 $j$ 位为 $1$，则表示第 $i$ 行第 $j$ 列已经被填充，否则表示未填充。

## Solution Explanation (English)

### Solution 1: Recursive Backtracking + State Compression

> **Thinking**
>
> We tile an $n\times m$ rectangle with as few squares as possible. $n,m \le 13$, so occupancy fits in one bitmask per row. Naive partitions are many, but the tile count prunes.
>
> Row-major search finds the first empty cell, tries every feasible side length, writes $\textit{filled}$, and recurses; XOR undoes the write. We stop when the tile count cannot beat the best known. Bitmasks make occupancy a bitwise test; backtracking covers the rectangle.

We can perform recursive backtracking by position, during which we use a variable $t$ to record the current number of tiles used.

- If $j = m$, i.e., the $i$-th row has been completely filled, then we recurse to the next row, i.e., $(i + 1, 0)$.
- If $i = n$, it means that all positions have been filled, we update the answer and return.
- If the current position $(i, j)$ has been filled, then directly recurse to the next position $(i, j + 1)$.
- Otherwise, we enumerate the maximum square side length $w$ that the current position $(i, j)$ can fill, and fill all positions from $(i, j)$ to $(i + w - 1, j + w - 1)$, then recurse to the next position $(i, j + w)$. When backtracking, we need to clear all positions from $(i, j)$ to $(i + w - 1, j + w - 1)$.

Since each position only has two states: filled or not filled, we can use an integer to represent the current state. We use an integer array $\textit{filled}$ of length $n$, where $\textit{filled}[i]$ represents the state of the $i$-th row. If the $j$-th bit of $\textit{filled}[i]$ is $1$, it means that the $i$-th row and the $j$-th column have been filled, otherwise it means not filled.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形尺寸 n 与 m"]) --> A["初始化行掩码 filled 与上界 ans = n * m"]
    A --> B["行优先跳至首个空格 (i, j)"]
    B --> C{"全部铺满?"}
    C -->|"是"| D["更新最少块数 ans = t"]
    C -->|"否"| E{"当前块数 t + 1 ≥ ans?"}
    E -->|"是"| F["剪枝返回上一层"]
    E -->|"否"| G["枚举最大可行边长，异或填充后递归并回溯恢复"]
    D --> Z(["返回全局最少瓷砖数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1240 Tiling a Rectangle with the Fewest Squares.js](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
function tilingRectangle(n, m) {
    let ans = n * m;
    const filled = new Array(n).fill(0);
    const dfs = (i, j, t)=>{
        if (j === m) {
            ++i;
            j = 0;
        }
        if (i === n) {
            ans = t;
            return;
        }
        if (filled[i] >> j & 1) {
            dfs(i, j + 1, t);
        } else if (t + 1 < ans) {
            let [r, c] = [
                0,
                0
            ];
            for(let k = i; k < n; ++k){
                if (filled[k] >> j & 1) {
                    break;
                }
                ++r;
            }
            for(let k = j; k < m; ++k){
                if (filled[i] >> k & 1) {
                    break;
                }
                ++c;
            }
            const mx = Math.min(r, c);
            for(let w = 1; w <= mx; ++w){
                for(let k = 0; k < w; ++k){
                    filled[i + w - 1] |= 1 << j + k;
                    filled[i + k] |= 1 << j + w - 1;
                }
                dfs(i, j + w, t + 1);
            }
            for(let x = i; x < i + mx; ++x){
                for(let y = j; y < j + mx; ++y){
                    filled[x] ^= 1 << y;
                }
            }
        }
    };
    dfs(0, 0, 0);
    return ans;
}
```

### Go

> 源码：[1240 Tiling a Rectangle with the Fewest Squares.go](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/description/

func tilingRectangle(n int, m int) int {
	ans := n * m
	filled := make([]int, n)
	var dfs func(i, j, t int)
	dfs = func(i, j, t int) {
		if j == m {
			i++
			j = 0
		}
		if i == n {
			ans = t
			return
		}
		if filled[i]>>j&1 == 1 {
			dfs(i, j+1, t)
		} else if t+1 < ans {
			var r, c int
			for k := i; k < n; k++ {
				if filled[k]>>j&1 == 1 {
					break
				}
				r++
			}
			for k := j; k < m; k++ {
				if filled[i]>>k&1 == 1 {
					break
				}
				c++
			}
			mx := min(r, c)
			for w := 1; w <= mx; w++ {
				for k := 0; k < w; k++ {
					filled[i+w-1] |= 1 << (j + k)
					filled[i+k] |= 1 << (j + w - 1)
				}
				dfs(i, j+w, t+1)
			}
			for x := i; x < i+mx; x++ {
				for y := j; y < j+mx; y++ {
					filled[x] ^= 1 << y
				}
			}
		}
	}
	dfs(0, 0, 0)
	return ans
}
```

### Rust

> 源码：[1240 Tiling a Rectangle with the Fewest Squares.rs](./1240%20Tiling%20a%20Rectangle%20with%20the%20Fewest%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/description/

struct Context<'a> {
    rows: usize,
    column_heights: &'a mut [usize],
    remaining: usize,
    used_squares: usize,
    result: usize,
}

impl Solution {
    fn dfs(context: &mut Context) {
        if context.used_squares + 1 < context.result {
            let (start, start_height) = context
                .column_heights
                .iter()
                .copied()
                .enumerate()
                .min_by_key(|&(_, height)| height)
                .unwrap();

            let max_length = (context.rows - start_height).min(
                context.column_heights[start + 1..]
                    .iter()
                    .copied()
                    .take_while(|&height| height == start_height)
                    .count()
                    + 1,
            );

            if max_length * max_length == context.remaining {
                context.result = context.used_squares + 1;
            } else {
                let saved_remaining = context.remaining;

                context.used_squares += 1;

                for length in (1..=max_length).rev() {
                    context.column_heights[start..start + length].fill(start_height + length);
                    context.remaining = saved_remaining - length * length;
                    Self::dfs(context);
                    context.column_heights[start + length - 1] = start_height;
                }

                context.remaining = saved_remaining;
                context.used_squares -= 1;
            }
        }
    }

    pub fn tiling_rectangle(n: i32, m: i32) -> i32 {
        let n = n as usize;
        let m = m as usize;
        let (rows, columns) = if m < n { (n, m) } else { (m, n) };

        let mut buffer = [0; 13];

        let mut context = Context {
            rows,
            column_heights: &mut buffer[..columns],
            remaining: (columns * rows),
            used_squares: 0,
            result: usize::MAX,
        };

        Self::dfs(&mut context);

        context.result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1240](https://leetcode.cn/problems/tiling-a-rectangle-with-the-fewest-squares/description/) · [LeetCode #1240](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/description/)。

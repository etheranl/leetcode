# [3858. 按位或的最小值 (Minimum Bitwise OR From Grid)](https://leetcode.cn/problems/minimum-bitwise-or-from-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-bitwise-or-from-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/) | 源码：[JavaScript](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.js) · [Go](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.go) · [Rust](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维整数数组 <code>grid</code>。</p>

<p>你必须从 <code>grid</code> 的每一行中&nbsp;<strong>选择恰好一个整数</strong>。</p>

<p>返回一个整数，表示从每行中选出的整数的<strong>&nbsp;按位或</strong>（bitwise OR）的<strong>&nbsp;最小可能值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,5],[2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从第一行选择 1，从第二行选择 2。</li>
	<li><code>1 | 2 = 3</code>​​​​​​​，这是最小可能值。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[3,5],[6,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从第一行选择 5，从第二行选择 4。</li>
	<li><code>5 | 4 = 5</code>​​​​​​​，这是最小可能值。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[7,9,8]]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 7 即可得到最小按位或值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup>​​​​​​​</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每行恰选一个数，最小化所选数的按位或。格子总数 $\le 10^5$，不能枚举选取。
>
> 或值希望高位尽量为 $0$。从高位试填：假设更高位已定，问当前位能否全体选到在已定高位与更低位任意的掩码下都不迫使该位为 $1$。
>
> 对试填掩码 $\textit{ans} \mid (2^i-1)$，若每行都存在 $x$ 使 $x$ 被该掩码覆盖，则当前位可保持 $0$，否则必须置 $1$。
>
> 高位优先的试填给出最小或值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Pick one number per row to minimize the bitwise OR. At most $10^5$ cells, so selections cannot be enumerated.
>
> We want high bits of the OR to stay $0$. Try bits from high to low: given higher bits already fixed, ask whether every row still has a value compatible with those bits (lower bits free).
>
> For the trial mask $\textit{ans} \mid (2^i-1)$, if each row has an $x$ covered by the mask, the current bit may stay $0$; otherwise it must be set.
>
> High-bit-first filling yields the minimum OR.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["求最大元素位宽 m，初始化 ans = 0"]
    A --> B["从高位到低位枚举比特 i = m - 1 到 0"]
    B --> C["构造试填掩码 mask = ans ∪ (2^i - 1)"]
    C --> D{"每行均存在 x 为 mask 的按位子集?"}
    D -->|"是"| E["第 i 位可保持为 0"]
    D -->|"否"| F["将第 i 位置 1: ans = ans ∪ 2^i"]
    E --> B
    F --> B
    B -->|"枚举完成"| Z(["返回最小按位或 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3858 Minimum Bitwise OR From Grid.js](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumOR(grid) {
    let mx = 0;
    for (const row of grid){
        mx = Math.max(mx, Math.max(...row));
    }
    const m = mx === 0 ? 0 : 32 - Math.clz32(mx);
    let ans = 0;
    for(let i = m - 1; i >= 0; i--){
        const mask = ans | (1 << i) - 1;
        for (const row of grid){
            let found = false;
            for (const x of row){
                if ((x | mask) === mask) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                ans |= 1 << i;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3858 Minimum Bitwise OR From Grid.go](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/

func minimumOR(grid [][]int) int {
	mx := 0
	for _, row := range grid {
		mx = max(mx, slices.Max(row))
	}

	m := bits.Len(uint(mx))
	ans := 0

	for i := m - 1; i >= 0; i-- {
		mask := ans | ((1 << i) - 1)
		for _, row := range grid {
			found := false
			for _, x := range row {
				if (x | mask) == mask {
					found = true
					break
				}
			}
			if !found {
				ans |= 1 << i
				break
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3858 Minimum Bitwise OR From Grid.rs](./3858%20Minimum%20Bitwise%20OR%20From%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/

impl Solution {
    pub fn minimum_or(grid: Vec<Vec<i32>>) -> i32 {
        let mx = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap_or(0) as u32;
        let m = (32 - mx.leading_zeros()) as usize;
        let mut ans = 0i32;

        for i in (0..m).rev() {
            let mask = ans | ((1 << i) - 1);
            let ok = grid
                .iter()
                .all(|row| row.iter().any(|&x| (x | mask) == mask));
            if !ok {
                ans |= 1 << i;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3858](https://leetcode.cn/problems/minimum-bitwise-or-from-grid/description/) · [LeetCode #3858](https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/)。

# [668. 乘法表中第k小的数 (Kth Smallest Number in Multiplication Table)](https://leetcode.cn/problems/kth-smallest-number-in-multiplication-table/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-number-in-multiplication-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/) | 源码：[JavaScript](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.js) · [Go](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.go) · [Rust](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.rs)

## 题目描述

<p>几乎每一个人都用&nbsp;<a href="https://baike.baidu.com/item/%E4%B9%98%E6%B3%95%E8%A1%A8">乘法表</a>。但是你能在乘法表中快速找到第 <code>k</code> 小的数字吗？</p>

<p>乘法表是大小为 <code>m x n</code> 的一个整数矩阵，其中&nbsp;<code>mat[i][j] == i * j</code>（下标从 <strong>1</strong> 开始）。</p>

<p>给你三个整数 <code>m</code>、<code>n</code> 和 <code>k</code>，请你在大小为&nbsp;<code>m x n</code> 的乘法表中，找出并返回第 <code>k</code>&nbsp;小的数字。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/multtable1-grid.jpg" style="width: 500px; height: 254px;" />
<pre>
<strong>输入：</strong>m = 3, n = 3, k = 5
<strong>输出：</strong>3
<strong>解释：</strong>第 5 小的数字是 3 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/multtable2-grid.jpg" style="width: 493px; height: 293px;" />
<pre>
<strong>输入：</strong>m = 2, n = 3, k = 6
<strong>输出：</strong>6
<strong>解释：</strong>第 6 小的数字是 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= m * n</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> $m\times n$ 乘法表中第 $k$ 小。表最大 $3\cdot 10^4$ 边，物化排序不可行。
>
> 对值 $x$ 二分：第 $i$ 行不超过 $x$ 的个数为 $\min(\lfloor x/i\rfloor, n)$。累加后与 $k$ 比较，找最小满足 $\textit{cnt}\ge k$ 的 $x$。

题目可以转换为，求有多少个数不超过 x。对于每一行 i，所有数都是 i 的倍数，不超过 x 的个数有 `x / i` 个。

二分枚举 x，累加每一行不超过 x 的个数，得到 cnt。找到 `cnt >= k` 的最小 x。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $k$-th smallest entry of an $m\times n$ multiplication table cannot be materialized when sides reach $3\cdot 10^4$.
>
> Binary-search the value $x$. Row $i$ contributes $\min(\lfloor x/i\rfloor, n)$ entries $\le x$. The answer is the smallest $x$ with count $\ge k$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与目标序号 k"]) --> A["初始化二分边界 low = 1, high = m × n"]
    A --> B{"low 小于 high?"}
    B -->|"否"| Z(["返回第 k 小的数 low"])
    B -->|"是"| C["取中值 mid，遍历行 i = 1..m 累加 min(floor(mid/i), n)"]
    C --> D{"累计个数 cnt 小于 k?"}
    D -->|"是"| E["令 low = mid + 1"]
    D -->|"否"| F["令 high = mid"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[668 Kth Smallest Number in Multiplication Table.js](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function(m, n, k) {
  let low = 1;
  let high = m * n;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (helper(middle) < k) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  return low;

  function helper(x) {
    let count = 0;
    for (let i = 1; i <= m; i++) {
      count += Math.min(Math.floor(x / i), n);
    }
    return count;
  }
};
```

### Go

> 源码：[668 Kth Smallest Number in Multiplication Table.go](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/

func findKthNumber(m int, n int, k int) int {
	left, right := 1, m*n
	for left < right {
		mid := (left + right) >> 1
		cnt := 0
		for i := 1; i <= m; i++ {
			cnt += min(mid/i, n)
		}
		if cnt >= k {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[668 Kth Smallest Number in Multiplication Table.rs](./668%20Kth%20Smallest%20Number%20in%20Multiplication%20Table.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/

impl Solution {
    fn check(m: u32, n: u32, k: u32, x: u32) -> bool {
        let top_rows = x / n;
        let mut count = n * top_rows;

        for i in (top_rows + 1)..=m.min(x) {
            count += x / i;
        }

        count < k
    }

    pub fn find_kth_number(m: i32, n: i32, k: i32) -> i32 {
        let m = m.cast_unsigned();
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let (m, n) = if n < m { (n, m) } else { (m, n) };

        assert!(n != 0);

        let mut left = 1;
        let mut right = m * n;

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(m, n, k, middle) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #668](https://leetcode.cn/problems/kth-smallest-number-in-multiplication-table/description/) · [LeetCode #668](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/)。

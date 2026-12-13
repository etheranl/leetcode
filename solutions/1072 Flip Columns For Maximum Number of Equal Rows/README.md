# [1072. 按列翻转得到最大值等行数 (Flip Columns For Maximum Number of Equal Rows)](https://leetcode.cn/problems/flip-columns-for-maximum-number-of-equal-rows/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-columns-for-maximum-number-of-equal-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/) | 源码：[JavaScript](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.js) · [Go](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.go) · [Rust](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.rs)

## 题目描述

<p>给定&nbsp;<code>m x n</code>&nbsp;矩阵&nbsp;<code>matrix</code>&nbsp;。</p>

<p>你可以从中选出任意数量的列并翻转其上的&nbsp;<strong>每个&nbsp;</strong>单元格。（即翻转后，单元格的值从 <code>0</code> 变成 <code>1</code>，或者从 <code>1</code> 变为 <code>0</code> 。）</p>

<p>返回 <em>经过一些翻转后，行内所有值都相等的最大行数</em>&nbsp;。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[0,1],[1,1]]
<strong>输出：</strong>1
<strong>解释：</strong>不进行翻转，有 1 行所有值都相等。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[0,1],[1,0]]
<strong>输出：</strong>2
<strong>解释：</strong>翻转第一列的值之后，这两行都由相等的值组成。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[0,0,0],[0,0,1],[1,1,0]]
<strong>输出：</strong>2
<strong>解释：</strong>翻转前两列的值之后，后两行由相等的值组成。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>matrix[i][j] == 0</code> 或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 翻转若干列后，相同的行会变成全 $0$ 或全 $1$。两行能同时被翻成相等，当且仅当它们相同或互为取反。 $m,n\le 300$，应按模式计数而不是枚举 $2^n$ 种翻转。
>
> 把每行规范化为「首元素为 $0$」的形式：若以 $1$ 开头则整行取反。这样互反的两行落入同一键。
>
> 哈希表统计规范化元组的出现次数，最大值即为答案。

我们观察发现，如果矩阵中的两行满足以下条件之一，则它们可以通过翻转某些列的方式得到相等的行：

1. 两行的对应位置元素相等，即如果其中一行元素为 $1,0,0,1$，则另一行元素也为 $1,0,0,1$；
1. 两行的对应位置元素相反，即如果其中一行元素为 $1,0,0,1$，则另一行元素为 $0,1,1,0$。

我们称满足以上条件之一的两行元素为“等价行”，那么题目所求的答案即为矩阵中最多包含等价行的行数。

因此，我们可以遍历矩阵的每一行，将每一行转换成第一个元素为 $0$ 的“等价行”。具体做法如下：

- 如果当前行的第一个元素为 $0$，那么当前行的元素保持不变；
- 如果当前行的第一个元素为 $1$，那么我们将当前行的每个元素进行翻转，即 $0$ 变成 $1$, $1$ 变成 $0$。也就是说，我们将以 $1$ 开头的行翻转成以 $0$ 开头的“等价行”。

这样一来，我们只需要用一个哈希表来统计转换后的每一行的出现次数，其中键为转换后的行（可以将所有数字拼接成一个字符串），值为该行出现的次数。最后，哈希表中值的最大值即为矩阵中最多包含等价行的行数。

时间复杂度 $O(mn)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

相似题目：

- [2128. 通过翻转行或列来去除所有的 1](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2128.Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After some column flips, identical rows become all zeros or all ones. Two rows can become equal iff they are equal or bitwise complements. $m,n\le 300$ rules out enumerating $2^n$ flip masks.
>
> Normalize each row so the first bit is $0$ (flip the whole row when it starts with $1$). Complements then share a key.
>
> A counter of those tuples; the maximum frequency is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 matrix"]) --> A["初始化哈希表 cnt 与 ans = 0"]
    A --> B["遍历矩阵每一行 row"]
    B --> C{"row[0] == 1?"}
    C -->|"是"| D["整行按位异或 1 取反（规范化首元为 0）"]
    C -->|"否"| E["保持原行不变"]
    D --> F["序列化该行并更新 cnt 频次与 ans"]
    E --> F
    F -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回最大等行模式数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1072 Flip Columns For Maximum Number of Equal Rows.js](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
function maxEqualRowsAfterFlips(matrix) {
    const cnt = new Map();
    let ans = 0;
    for (const row of matrix){
        if (row[0] === 1) {
            for(let i = 0; i < row.length; i++){
                row[i] ^= 1;
            }
        }
        const s = row.join('');
        cnt.set(s, (cnt.get(s) || 0) + 1);
        ans = Math.max(ans, cnt.get(s));
    }
    return ans;
}
```

### Go

> 源码：[1072 Flip Columns For Maximum Number of Equal Rows.go](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.go)

```go
// @desc see:https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/

func maxEqualRowsAfterFlips(matrix [][]int) (ans int) {
	cnt := map[string]int{}
	for _, row := range matrix {
		s := []byte{}
		for _, x := range row {
			if row[0] == 1 {
				x ^= 1
			}
			s = append(s, byte(x)+'0')
		}
		t := string(s)
		cnt[t]++
		ans = max(ans, cnt[t])
	}
	return
}
```

### Rust

> 源码：[1072 Flip Columns For Maximum Number of Equal Rows.rs](./1072%20Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_equal_rows_after_flips(matrix: Vec<Vec<i32>>) -> i32 {
        let mut buckets = HashMap::new();
        let mut result = 0;

        for row in &matrix {
            let (&first, rest) = row.split_first().unwrap();
            let mut key = [0_u8; 38];

            for (i, &value) in rest.iter().enumerate() {
                if value != first {
                    key[i / 8] |= 1 << (i % 8);
                }
            }

            result = result.max(*buckets.entry(key).and_modify(|count| *count += 1).or_insert(1));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1072](https://leetcode.cn/problems/flip-columns-for-maximum-number-of-equal-rows/description/) · [LeetCode #1072](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/)。

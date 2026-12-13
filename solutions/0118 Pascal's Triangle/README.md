# [118. 杨辉三角 (Pascal's Triangle)](https://leetcode.cn/problems/pascals-triangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/pascals-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pascals-triangle/description/) | 源码：[JavaScript](./118%20Pascal's%20Triangle.js) · [Go](./118%20Pascal's%20Triangle.go) · [Rust](./118%20Pascal's%20Triangle.rs)

## 题目描述

<p>给定一个非负整数&nbsp;<code>numRows</code>。</p>

<p>返回「杨辉三角」的前&nbsp;<code>numRows</code>&nbsp;行。</p>

<p>在<strong>「杨辉三角」</strong>中，每个数是它左上方和右上方的数的和。</p>

<p><img alt="" src="./images/1626927345-DZmfxB-PascalTriangleAnimated2.gif" /></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> numRows = 5
<strong>输出:</strong> [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> numRows = 1
<strong>输出:</strong> [[1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= numRows &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 第 $i$ 行由上一行相邻两项相加得到，两端为 $1$。 $\textit{numRows}\le 30$，按行模拟即可。每一行只依赖上一行，依次生成并保存。

我们先创建一个答案数组 $f$，然后将 $f$ 的第一行元素设为 $[1]$。接下来，我们从第二行开始，每一行的开头和结尾元素都是 $1$，其它 $f[i][j] = f[i - 1][j - 1] + f[i - 1][j]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为给定的行数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Row $i$ is formed by adding adjacent entries of row $i-1$, with $1$s on both ends. $\textit{numRows}\le 30$, so building row by row is enough. Each row depends only on the previous one.

We first create an answer array $f$, then set the first row of $f$ to $[1]$. Next, starting from the second row, the first and last elements of each row are $1$, and for other elements $f[i][j] = f[i - 1][j - 1] + f[i - 1][j]$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the given number of rows.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行数 numRows"]) --> A["初始化结果二维数组 res = [[1]]"]
    A --> B{"当前行 i 小于 numRows?"}
    B -->|"否"| Z(["返回杨辉三角 res"])
    B -->|"是"| C["首尾填 1 构造新行 cur"]
    C --> D["中间项取上一行相邻和 res[i-1][j-1]+res[i-1][j]"]
    D --> E["将 cur 推入 res 并令 i++"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[118 Pascal's Triangle.js](./118%20Pascal's%20Triangle.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/pascals-triangle/description/
*/

// [
//   [1],
//  [1,1],
// [1,2,1],
// [1,3,3,1],
// [1,4,6,4,1]
// ]


/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
  let result = [[1]]
  if (numRows === 0) {   // 如果输入0则直接返回[]
    return []
  }
  for (let i = 1; i < numRows; i++) {
    let curArr = [1]       // 初始化当前项数组
    for (let j = 1; j <= i; j++) {
      if (j > i / 2) {     // 对称
        curArr.push(curArr[i - j])
      } else {
        curArr.push(result[i - 1][j - 1] + result[i - 1][j])  // 计算第j项，为上一个数组的[j - 1]和j项之和
      }
    }
    result.push(curArr)
  }
  return result
};

generate(5)
```

### Go

> 源码：[118 Pascal's Triangle.go](./118%20Pascal's%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/pascals-triangle/description/

func generate(numRows int) [][]int {
	f := [][]int{[]int{1}}
	for i := 0; i < numRows-1; i++ {
		g := []int{1}
		for j := 1; j < len(f[i]); j++ {
			g = append(g, f[i][j-1]+f[i][j])
		}
		g = append(g, 1)
		f = append(f, g)
	}
	return f
}
```

### Rust

> 源码：[118 Pascal's Triangle.rs](./118%20Pascal's%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/pascals-triangle/description/

impl Solution {
    pub fn generate(num_rows: i32) -> Vec<Vec<i32>> {
        let mut f = vec![vec![1]];
        for i in 1..num_rows {
            let mut g = vec![1];
            for j in 1..f[i as usize - 1].len() {
                g.push(f[i as usize - 1][j - 1] + f[i as usize - 1][j]);
            }
            g.push(1);
            f.push(g);
        }
        f
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #118](https://leetcode.cn/problems/pascals-triangle/description/) · [LeetCode #118](https://leetcode.com/problems/pascals-triangle/description/)。

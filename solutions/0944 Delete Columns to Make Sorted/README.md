# [944. 删列造序 (Delete Columns to Make Sorted)](https://leetcode.cn/problems/delete-columns-to-make-sorted/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-columns-to-make-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-columns-to-make-sorted/description/) | 源码：[JavaScript](./944%20Delete%20Columns%20to%20Make%20Sorted.js) · [Go](./944%20Delete%20Columns%20to%20Make%20Sorted.go) · [Rust](./944%20Delete%20Columns%20to%20Make%20Sorted.rs)

## 题目描述

<p>给你由 <code>n</code> 个小写字母字符串组成的数组 <code>strs</code>，其中每个字符串长度相等。</p>

<p>这些字符串可以每个一行，排成一个网格。例如，<code>strs = ["abc", "bce", "cae"]</code> 可以排列为：</p>

<pre>
abc
bce
cae</pre>

<p>你需要找出并删除 <strong>不是按字典序非严格递增排列的</strong> 列。在上面的例子（下标从 0 开始）中，列 0（<code>'a'</code>, <code>'b'</code>, <code>'c'</code>）和列 2（<code>'c'</code>, <code>'e'</code>, <code>'e'</code>）都是按字典序非严格递增排列的，而列 1（<code>'b'</code>, <code>'c'</code>, <code>'a'</code>）不是，所以要删除列 1 。</p>

<p>返回你需要删除的列数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["cba","daf","ghi"]
<strong>输出：</strong>1
<strong>解释：</strong>网格示意如下：
  cba
  daf
  ghi
列 0 和列 2 按升序排列，但列 1 不是，所以只需要删除列 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>strs = ["a","b"]
<strong>输出：</strong>0
<strong>解释：</strong>网格示意如下：
  a
  b
只有列 0 这一列，且已经按升序排列，所以不用删除任何列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>strs = ["zyx","wvu","tsr"]
<strong>输出：</strong>3
<strong>解释：</strong>网格示意如下：
  zyx
  wvu
  tsr
所有 3 列都是非升序排列的，所以都要删除。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == strs.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 1000</code></li>
	<li><code>strs[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：逐列比较

> **思考**
>
> 删除最少列使每一列从上到下非降。列之间独立，一列只要存在相邻逆序就必须删。逐列比较相邻行，发现逆序即计数并处理下一列。

我们记字符串数组 $\textit{strs}$ 的行数为 $n$，列数为 $m$。

遍历每一列，从第二行开始，逐列比较当前行和上一行的字符，如果当前行的字符小于上一行的字符，说明当前列不是按字典序非严格递增排列的，需要删除，结果加一，然后跳出内层循环。

最后返回结果即可。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 为字符串数组 $\textit{strs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Compare Column by Column

> **Thinking**
>
> Delete the fewest columns so each remaining column is nondecreasing top to bottom. Columns are independent: any adjacent inversion forces a deletion. Scan each column and count it as soon as a descent appears.

We denote the number of rows in the string array $\textit{strs}$ as $n$, and the number of columns as $m$.

We traverse each column, starting from the second row, and compare the character of the current row with that of the previous row column by column. If the character of the current row is less than that of the previous row, it indicates that the current column is not arranged in non-strictly increasing lexicographical order, and we need to delete it, incrementing the result by one, then break out of the inner loop.

Finally, we return the result.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the total length of the strings in the array $\textit{strs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串矩阵 strs"]) --> A["外层枚举列下标 j = 0..m-1"]
    A --> B["内层枚举相邻行 i = 1..n-1"]
    B --> C{"strs[i][j] 小于 strs[i-1][j]?"}
    C -->|"是"| D["删列数 ans 加 1 并跳出当前列"]
    C -->|"否"| B
    D --> Z(["所有列扫完返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[944 Delete Columns to Make Sorted.js](./944%20Delete%20Columns%20to%20Make%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
function minDeletionSize(strs) {
    const [m, n] = [
        strs[0].length,
        strs.length
    ];
    let ans = 0;
    for(let j = 0; j < m; ++j){
        for(let i = 1; i < n; ++i){
            if (strs[i][j] < strs[i - 1][j]) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[944 Delete Columns to Make Sorted.go](./944%20Delete%20Columns%20to%20Make%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted/description/

func minDeletionSize(strs []string) (ans int) {
	m, n := len(strs[0]), len(strs)
	for j := 0; j < m; j++ {
		for i := 1; i < n; i++ {
			if strs[i][j] < strs[i-1][j] {
				ans++
				break
			}
		}
	}
	return
}
```

### Rust

> 源码：[944 Delete Columns to Make Sorted.rs](./944%20Delete%20Columns%20to%20Make%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted/description/

impl Solution {
    pub fn min_deletion_size(strs: Vec<String>) -> i32 {
        let n = strs.len();
        let m = strs[0].len();
        let mut ans = 0;
        for j in 0..m {
            for i in 1..n {
                if strs[i].as_bytes()[j] < strs[i - 1].as_bytes()[j] {
                    ans += 1;
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #944](https://leetcode.cn/problems/delete-columns-to-make-sorted/description/) · [LeetCode #944](https://leetcode.com/problems/delete-columns-to-make-sorted/description/)。

# [955. 删列造序 II (Delete Columns to Make Sorted II)](https://leetcode.cn/problems/delete-columns-to-make-sorted-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-columns-to-make-sorted-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/description/) | 源码：[JavaScript](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.js) · [Go](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.go) · [Rust](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.rs)

## 题目描述

<p>给定由 <code>n</code> 个字符串组成的数组 <code>strs</code>，其中每个字符串长度相等。</p>

<p>选取一个删除索引序列，对于 <code>strs</code> 中的每个字符串，删除对应每个索引处的字符。</p>

<p>比如，有 <code>strs = ["abcdef", "uvwxyz"]</code>，删除索引序列 <code>{0, 2, 3}</code>，删除后 <code>strs</code> 为<code>["bef", "vyz"]</code>。</p>

<p>假设，我们选择了一组删除索引 <code>answer</code>，那么在执行删除操作之后，最终得到的数组的元素是按 <strong>字典序</strong>（<code>strs[0] <= strs[1] <= strs[2] ... <= strs[n - 1]</code>）排列的，然后请你返回 <code>answer.length</code> 的最小可能值。</p>

<p> </p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["ca","bb","ac"]
<strong>输出：</strong>1
<strong>解释： </strong>
删除第一列后，strs = ["a", "b", "c"]。
现在 strs 中元素是按字典排列的 (即，strs[0] <= strs[1] <= strs[2])。
我们至少需要进行 1 次删除，因为最初 strs 不是按字典序排列的，所以答案是 1。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>strs = ["xc","yb","za"]
<strong>输出：</strong>0
<strong>解释：</strong>
strs 的列已经是按字典序排列了，所以我们不需要删除任何东西。
注意 strs 的行不需要按字典序排列。
也就是说，strs[0][0] <= strs[0][1] <= ... 不一定成立。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>strs = ["zyx","wvu","tsr"]
<strong>输出：</strong>3
<strong>解释：</strong>
我们必须删掉每一列。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == strs.length</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>1 <= strs[i].length <= 100</code></li>
	<li><code>strs[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 删除最少列使整行从上到下按字典序非降。字典序由左到右第一处不同决定，已分出大小的相邻对不再受后面列影响。从左扫描：若某对尚未确定且当前列逆序，则该列必须删；否则用本列严格升序把对标记为已确定。

字符串按字典序比较时，从左到右比较，第一个不相等的字符决定了两个字符串的大小关系。因此我们可以从左到右遍历每一列，判断当前列是否需要删除。

我们维护一个长度为 $n - 1$ 的布尔数组 $st$，表示相邻的字符串对是否已经确定了大小关系。如果已经确定了大小关系，那么后续在这两个字符串之间的任何字符比较都不会改变它们的大小关系。

对于每一列 $j$，我们遍历所有相邻的字符串对 $(\textit{strs}[i], \textit{strs}[i + 1])$：

- 如果 $st[i]$ 为假且 $\textit{strs}[i][j] > \textit{strs}[i + 1][j]$，说明当前列必须删除，我们将答案加一并跳过该列的处理；
- 否则，如果 $st[i]$ 为假且 $\textit{strs}[i][j] < \textit{strs}[i + 1][j]$，说明当前列确定了这两个字符串的大小关系，我们将 $st[i]$ 设为真。

遍历完所有列后，答案即为需要删除的列数。

这个贪心策略是最优的，因为字典序由从左到右第一个不同列决定。若当前列不删除且导致某对字符串顺序错误，则无论后续列如何，都无法修正这一错误，因此必须删除当前列。若当前列不删除且不导致任何字符串对顺序错误，则保留当前列不会影响最终的字典序关系。

时间复杂度 $O(nm)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为字符串数组的长度和每个字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Delete the fewest columns so the rows are lexicographically nondecreasing. Lexicographic order is decided by the first differing column, so a pair already ordered is immune to later columns. Scan left to right: if an undecided pair descends in this column, the column must go; otherwise mark pairs that become strictly increasing.

When comparing strings in lexicographical order, we compare from left to right, and the first unequal character determines the ordering relationship between two strings. Therefore, we can traverse each column from left to right and determine whether the current column needs to be deleted.

We maintain a boolean array $st$ of length $n - 1$, indicating whether the ordering relationship between adjacent string pairs has been determined. If the ordering relationship has been determined, then any subsequent character comparison between these two strings will not change their ordering relationship.

For each column $j$, we traverse all adjacent string pairs $(\textit{strs}[i], \textit{strs}[i + 1])$:

- If $st[i]$ is false and $\textit{strs}[i][j] > \textit{strs}[i + 1][j]$, it means the current column must be deleted. We increment the answer by one and skip processing this column;
- Otherwise, if $st[i]$ is false and $\textit{strs}[i][j] < \textit{strs}[i + 1][j]$, it means the current column determines the ordering relationship between these two strings. We set $st[i]$ to true.

After traversing all columns, the answer is the number of columns that need to be deleted.

This greedy strategy is optimal because lexicographical order is determined by the first different column from left to right. If the current column is not deleted and causes incorrect ordering for some string pair, then regardless of subsequent columns, this error cannot be corrected, so the current column must be deleted. If the current column is not deleted and does not cause incorrect ordering for any string pair, then keeping the current column will not affect the final lexicographical ordering relationship.

The time complexity is $O(nm)$, and the space complexity is $O(n)$, where $n$ and $m$ are the length of the string array and the length of each string, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["初始化已定序数组 st[0..n-2] 为 false"]
    A --> B["从左到右枚举每一列 j"]
    B --> C{"存在未定序行 i 满足 strs[i][j] 大于 strs[i+1][j]?"}
    C -->|"是"| D["必须删除该列, 答案 ans 加 1"]
    C -->|"否"| E["保留该列, 若 strs[i][j] 小于 strs[i+1][j] 则标 st[i]=true"]
    D --> Z(["全部列扫完返回 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[955 Delete Columns to Make Sorted II.js](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted-ii/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
function minDeletionSize(strs) {
    const n = strs.length;
    const m = strs[0].length;
    const st = Array(n - 1).fill(false);
    let ans = 0;
    for(let j = 0; j < m; j++){
        let mustDel = false;
        for(let i = 0; i < n - 1; i++){
            if (!st[i] && strs[i][j] > strs[i + 1][j]) {
                mustDel = true;
                break;
            }
        }
        if (mustDel) {
            ans++;
        } else {
            for(let i = 0; i < n - 1; i++){
                if (!st[i] && strs[i][j] < strs[i + 1][j]) {
                    st[i] = true;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[955 Delete Columns to Make Sorted II.go](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.go)

```go
// @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted-ii/description/

func minDeletionSize(strs []string) int {
	n := len(strs)
	m := len(strs[0])
	st := make([]bool, n-1)
	ans := 0
	for j := 0; j < m; j++ {
		mustDel := false
		for i := 0; i < n-1; i++ {
			if !st[i] && strs[i][j] > strs[i+1][j] {
				mustDel = true
				break
			}
		}
		if mustDel {
			ans++
		} else {
			for i := 0; i < n-1; i++ {
				if !st[i] && strs[i][j] < strs[i+1][j] {
					st[i] = true
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[955 Delete Columns to Make Sorted II.rs](./955%20Delete%20Columns%20to%20Make%20Sorted%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-columns-to-make-sorted-ii/description/

impl Solution {
    pub fn min_deletion_size(strs: Vec<String>) -> i32 {
        let n = strs.len();
        let m = strs[0].len();
        let mut st = vec![false; n - 1];
        let mut ans = 0;

        for j in 0..m {
            let mut must_del = false;
            for i in 0..n - 1 {
                if !st[i] && strs[i].as_bytes()[j] > strs[i + 1].as_bytes()[j] {
                    must_del = true;
                    break;
                }
            }
            if must_del {
                ans += 1;
            } else {
                for i in 0..n - 1 {
                    if !st[i] && strs[i].as_bytes()[j] < strs[i + 1].as_bytes()[j] {
                        st[i] = true;
                    }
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
- 题目来源：[力扣中文 #955](https://leetcode.cn/problems/delete-columns-to-make-sorted-ii/description/) · [LeetCode #955](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/description/)。

# [1769. 移动所有球到每个盒子所需的最小操作数 (Minimum Number of Operations to Move All Balls to Each Box)](https://leetcode.cn/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/) | 源码：[JavaScript](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.js) · [Go](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.go) · [Rust](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.rs)

## 题目描述

<p>有 <code>n</code> 个盒子。给你一个长度为 <code>n</code> 的二进制字符串 <code>boxes</code> ，其中 <code>boxes[i]</code> 的值为 <code>'0'</code> 表示第 <code>i</code> 个盒子是 <strong>空</strong> 的，而 <code>boxes[i]</code> 的值为 <code>'1'</code> 表示盒子里有 <strong>一个</strong> 小球。</p>

<p>在一步操作中，你可以将 <strong>一个</strong> 小球从某个盒子移动到一个与之相邻的盒子中。第 <code>i</code> 个盒子和第 <code>j</code> 个盒子相邻需满足 <code>abs(i - j) == 1</code> 。注意，操作执行后，某些盒子中可能会存在不止一个小球。</p>

<p>返回一个长度为 <code>n</code> 的数组 <code>answer</code> ，其中 <code>answer[i]</code> 是将所有小球移动到第 <code>i</code> 个盒子所需的 <strong>最小</strong> 操作数。</p>

<p>每个 <code>answer[i]</code> 都需要根据盒子的 <strong>初始状态</strong> 进行计算。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>boxes = "110"
<strong>输出：</strong>[1,1,3]
<strong>解释：</strong>每个盒子对应的最小操作数如下：
1) 第 1 个盒子：将一个小球从第 2 个盒子移动到第 1 个盒子，需要 1 步操作。
2) 第 2 个盒子：将一个小球从第 1 个盒子移动到第 2 个盒子，需要 1 步操作。
3) 第 3 个盒子：将一个小球从第 1 个盒子移动到第 3 个盒子，需要 2 步操作。将一个小球从第 2 个盒子移动到第 3 个盒子，需要 1 步操作。共计 3 步操作。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>boxes = "001011"
<strong>输出：</strong>[11,8,5,4,3,4]</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == boxes.length</code></li>
	<li><code>1 &lt;= n &lt;= 2000</code></li>
	<li><code>boxes[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 把所有球移到盒子 $i$ 的代价是各球下标与 $i$ 的距离之和。 $n\le 2000$，对每个 $i$ 扫全部球可行，但可线性完成。
>
> 左（右）侧代价可由相邻位置递推：多一个左侧球，整体代价增加该球数。预处理 $\textit{left}[i]$ 与 $\textit{right}[i]$ 后相加。

我们可以预处理出每个位置 $i$ 左边的小球移动到 $i$ 的操作数，记为 $\textit{left}[i]$；每个位置 $i$ 右边的小球移动到 $i$ 的操作数，记为 $\textit{right}[i]$。那么答案数组的第 $i$ 个元素就是 $\textit{left}[i] + \textit{right}[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{boxes}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sums

> **Thinking**
>
> The cost of gathering every ball at box $i$ is the sum of index distances. $n\le 2000$ allows a double loop, but a linear recurrence exists.
>
> The left (right) cost follows from the neighbour: one more ball on that side increases the cost by the ball count. Precompute $\textit{left}[i]$ and $\textit{right}[i]$ and add them.

Precompute $\textit{left}[i]$ as the cost of moving all balls on the left of $i$ to position $i$, and $\textit{right}[i]$ as the cost of moving all balls on the right of $i$ to position $i$. The answer at $i$ is $\textit{left}[i] + \textit{right}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{boxes}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 boxes"]) --> A["从左向右扫描，递推左侧球移到 i 的代价 left[i]"]
    A --> B["从右向左扫描，递推右侧球移到 i 的代价 right[i]"]
    B --> C["遍历每个位置 i，计算 ans[i] = left[i] + right[i]"]
    C --> Z(["返回操作数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1769 Minimum Number of Operations to Move All Balls to Each Box.js](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/
 */

/**
 * @param {string} boxes
 * @return {number[]}
 */
function minOperations(boxes) {
    const n = boxes.length;
    const ans = Array(n).fill(0);
    const ones = [];

    for (let i = 0; i < n; i++) {
        if (+boxes[i]) {
            ones.push(i);
        }
    }

    for (let i = 0; i < n; i++) {
        for (const j of ones) {
            ans[i] += Math.abs(i - j);
        }
    }

    return ans;
}
```

### Go

> 源码：[1769 Minimum Number of Operations to Move All Balls to Each Box.go](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/

func minOperations(boxes string) []int {
	n := len(boxes)
	left := make([]int, n)
	right := make([]int, n)
	for i, cnt := 1, 0; i < n; i++ {
		if boxes[i-1] == '1' {
			cnt++
		}
		left[i] = left[i-1] + cnt
	}
	for i, cnt := n-2, 0; i >= 0; i-- {
		if boxes[i+1] == '1' {
			cnt++
		}
		right[i] = right[i+1] + cnt
	}
	ans := make([]int, n)
	for i := range ans {
		ans[i] = left[i] + right[i]
	}
	return ans
}
```

### Rust

> 源码：[1769 Minimum Number of Operations to Move All Balls to Each Box.rs](./1769%20Minimum%20Number%20of%20Operations%20to%20Move%20All%20Balls%20to%20Each%20Box.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/

impl Solution {
    pub fn min_operations(boxes: String) -> Vec<i32> {
        let s = boxes.as_bytes();
        let n = s.len();
        let mut left = vec![0; n];
        let mut right = vec![0; n];
        let mut count = 0;
        for i in 1..n {
            if s[i - 1] == b'1' {
                count += 1;
            }
            left[i] = left[i - 1] + count;
        }
        count = 0;
        for i in (0..n - 1).rev() {
            if s[i + 1] == b'1' {
                count += 1;
            }
            right[i] = right[i + 1] + count;
        }
        (0..n).into_iter().map(|i| left[i] + right[i]).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1769](https://leetcode.cn/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/) · [LeetCode #1769](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/description/)。

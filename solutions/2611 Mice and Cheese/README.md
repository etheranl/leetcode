# [2611. 老鼠和奶酪 (Mice and Cheese)](https://leetcode.cn/problems/mice-and-cheese/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/mice-and-cheese/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mice-and-cheese/description/) | 源码：[JavaScript](./2611%20Mice%20and%20Cheese.js) · [Go](./2611%20Mice%20and%20Cheese.go) · [Rust](./2611%20Mice%20and%20Cheese.rs)

## 题目描述

<p>有两只老鼠和&nbsp;<code>n</code>&nbsp;块不同类型的奶酪，每块奶酪都只能被其中一只老鼠吃掉。</p>

<p>下标为 <code>i</code>&nbsp;处的奶酪被吃掉的得分为：</p>

<ul>
	<li>如果第一只老鼠吃掉，则得分为&nbsp;<code>reward1[i]</code>&nbsp;。</li>
	<li>如果第二只老鼠吃掉，则得分为&nbsp;<code>reward2[i]</code>&nbsp;。</li>
</ul>

<p>给你一个正整数数组&nbsp;<code>reward1</code>&nbsp;，一个正整数数组&nbsp;<code>reward2</code>&nbsp;，和一个非负整数&nbsp;<code>k</code>&nbsp;。</p>

<p>请你返回第一只老鼠恰好吃掉 <code>k</code>&nbsp;块奶酪的情况下，<strong>最大</strong>&nbsp;得分为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>reward1 = [1,1,3,4], reward2 = [4,4,1,1], k = 2
<b>输出：</b>15
<b>解释：</b>这个例子中，第一只老鼠吃掉第 2&nbsp;和 3 块奶酪（下标从 0 开始），第二只老鼠吃掉第 0 和 1 块奶酪。
总得分为 4 + 4 + 3 + 4 = 15 。
15 是最高得分。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>reward1 = [1,1], reward2 = [1,1], k = 2
<b>输出：</b>2
<b>解释：</b>这个例子中，第一只老鼠吃掉第 0 和 1 块奶酪（下标从 0 开始），第二只老鼠不吃任何奶酪。
总得分为 1 + 1 = 2 。
2 是最高得分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == reward1.length == reward2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= reward1[i],&nbsp;reward2[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 第一只老鼠恰吃 $k$ 块，其余归第二只。枚举子集 $C(n,k)$ 在 $n \le 10^5$ 下不可行。
>
> 先把全部奶酪记给第二只，再挑选 $k$ 块改给第一只，得分变化为 $\textit{reward1}[i]-\textit{reward2}[i]$。变化量越大越应改分。
>
> 按下标差降序排序，前 $k$ 块用 $\textit{reward1}$，其余用 $\textit{reward2}$。

我们可以先将所有奶酪分给第二只老鼠，因此初始得分为 $\sum_{i=0}^{n-1} \textit{reward2}[i]$。

接下来，考虑将其中 $k$ 块奶酪分给第一只老鼠，那么我们应该如何选择这 $k$ 块奶酪呢？显然，将第 $i$ 块奶酪从第二只老鼠分给第一只老鼠，得分的变化量为 $\textit{reward1}[i] - \textit{reward2}[i]$，我们希望这个变化量尽可能大，这样才能使得总得分最大。

因此，我们将奶酪按照 $\textit{reward1}[i] - \textit{reward2}[i]$ 从大到小排序，前 $k$ 块奶酪由第一只老鼠吃掉，剩下的奶酪由第二只老鼠吃掉，即可得到最大得分。也即是说，我们将初始得分加上 $\sum_{i=0}^{k-1} (\textit{reward1}[i] - \textit{reward2}[i])$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为奶酪的数量。

相似题目：

- [1029. 两地调度](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1029.Two%20City%20Scheduling/README.md)

## Solution Explanation (English)

### Solution 1: Greedy + Sort

> **Thinking**
>
> The first mouse eats exactly $k$ pieces. Choosing a $k$-subset is impossible for $n \le 10^5$.
>
> Give every piece to the second mouse first, then switch $k$ pieces to the first; the delta is $\textit{reward1}[i]-\textit{reward2}[i]$. Larger deltas should be switched.
>
> Sort indices by that difference descending; the first $k$ use $\textit{reward1}$, the rest $\textit{reward2}$.

We can first give all the cheese to the second mouse. Next, consider giving $k$ pieces of cheese to the first mouse. How should we choose these $k$ pieces of cheese? Obviously, if we give the $i$-th piece of cheese from the second mouse to the first mouse, the change in the score is $\textit{reward1}[i] - \textit{reward2}[i]$. We hope that this change is as large as possible, so that the total score is maximized.

Therefore, we sort the cheese in decreasing order of `reward1[i] - reward2[i]`. The first $k$ pieces of cheese are eaten by the first mouse, and the remaining cheese is eaten by the second mouse to obtain the maximum score.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of cheeses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 reward1, reward2, k"]) --> A["构造下标数组 idx = [0..n-1]"]
    A --> B["按差值 reward1[i] - reward2[i] 降序排序 idx"]
    B --> C["前 k 个下标累加 reward1[idx[i]]"]
    C --> D["剩余下标累加 reward2[idx[i]]"]
    D --> Z(["返回最大总得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2611 Mice and Cheese.js](./2611%20Mice%20and%20Cheese.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mice-and-cheese/description/
 */

/**
 * @param {number[]} reward1
 * @param {number[]} reward2
 * @param {number} k
 * @return {number}
 */
function miceAndCheese(reward1, reward2, k) {
    const n = reward1.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>reward1[j] - reward2[j] - (reward1[i] - reward2[i]));
    let ans = 0;
    for(let i = 0; i < k; ++i){
        ans += reward1[idx[i]];
    }
    for(let i = k; i < n; ++i){
        ans += reward2[idx[i]];
    }
    return ans;
}
```

### Go

> 源码：[2611 Mice and Cheese.go](./2611%20Mice%20and%20Cheese.go)

```go
// @desc see:https://leetcode.com/problems/mice-and-cheese/description/

func miceAndCheese(reward1 []int, reward2 []int, k int) (ans int) {
	n := len(reward1)
	idx := make([]int, n)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool {
		i, j = idx[i], idx[j]
		return reward1[j]-reward2[j] < reward1[i]-reward2[i]
	})
	for i := 0; i < k; i++ {
		ans += reward1[idx[i]]
	}
	for i := k; i < n; i++ {
		ans += reward2[idx[i]]
	}
	return
}
```

### Rust

> 源码：[2611 Mice and Cheese.rs](./2611%20Mice%20and%20Cheese.rs)

```rust
// @desc see:https://leetcode.com/problems/mice-and-cheese/description/

impl Solution {
    pub fn mice_and_cheese(reward1: Vec<i32>, reward2: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2611](https://leetcode.cn/problems/mice-and-cheese/description/) · [LeetCode #2611](https://leetcode.com/problems/mice-and-cheese/description/)。

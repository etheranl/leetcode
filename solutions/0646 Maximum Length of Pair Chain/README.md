# [646. 最长数对链 (Maximum Length of Pair Chain)](https://leetcode.cn/problems/maximum-length-of-pair-chain/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`排序`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-pair-chain/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-pair-chain/description/) | 源码：[JavaScript](./646%20Maximum%20Length%20of%20Pair%20Chain.js) · [Go](./646%20Maximum%20Length%20of%20Pair%20Chain.go) · [Rust](./646%20Maximum%20Length%20of%20Pair%20Chain.rs)

## 题目描述

<p>给你一个由&nbsp;<code>n</code>&nbsp;个数对组成的数对数组&nbsp;<code>pairs</code>&nbsp;，其中&nbsp;<code>pairs[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;且&nbsp;<code>left<sub>i</sub>&nbsp;&lt; right<sub>i</sub></code><sub> 。</sub></p>

<p>现在，我们定义一种 <strong>跟随</strong> 关系，当且仅当&nbsp;<code>b &lt; c</code>&nbsp;时，数对&nbsp;<code>p2 = [c, d]</code>&nbsp;才可以跟在&nbsp;<code>p1 = [a, b]</code>&nbsp;后面。我们用这种形式来构造 <strong>数对链</strong> 。</p>

<p>找出并返回能够形成的 <strong>最长数对链的长度</strong> 。</p>

<p>你不需要用到所有的数对，你可以以任何顺序选择其中的一些数对来构造。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>pairs =&nbsp;[[1,2], [2,3], [3,4]]
<strong>输出：</strong>2
<strong>解释：</strong>最长的数对链是 [1,2] -&gt; [3,4] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,2],[7,8],[4,5]]
<b>输出：</b>3
<b>解释：</b>最长的数对链是 [1,2] -&gt; [4,5] -&gt; [7,8] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == pairs.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>-1000 &lt;= left<sub>i</sub>&nbsp;&lt; right<sub>i</sub>&nbsp;&lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 数对链要求严格递增，类似最长递增子序列，DP 为 $O(n^2)$，对数可达 $10^3$ 以上时希望更快。
>
> 按右端点排序后，能接就接：右端越小越容易再接后面的对。一次扫描即得多条链的最大长度。

我们将所有数对按照第二个数的升序排序，用一个变量 $\textit{pre}$ 维护已经选择的数对的第二个数的最大值。

遍历排序后的数对，如果当前数对的第一个数大于 $\textit{pre}$，那么我们可以贪心地选择当前数对，答案加一，并将 $\textit{pre}$ 更新为当前数对的第二个数。

遍历结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数对的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> A chain is a strictly increasing sequence of pairs. LIS-style DP is $O(n^2)$.
>
> Sort by the right end and take a pair whenever it fits. Smaller right ends leave more room, so one greedy pass is optimal.

We sort all pairs in ascending order by the second number, and use a variable $\textit{pre}$ to maintain the maximum value of the second number of the selected pairs.

We traverse the sorted pairs. If the first number of the current pair is greater than $\textit{pre}$, we can greedily select the current pair, increment the answer by one, and update $\textit{pre}$ to the second number of the current pair.

After the traversal, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of pairs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数对数组 pairs"]) --> A["按每个数对的右端点 b 升序排序"]
    A --> B["初始化 pre = -∞ 与链长 ans = 0"]
    B --> C{"遍历数对 [a, b]?"}
    C -->|"遍历结束"| Z(["返回最长链长度 ans"])
    C -->|"pre 小于 a"| D["接入该数对，ans 加 1 并令 pre = b"]
    C -->|"pre ≥ a"| C
    D --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[646 Maximum Length of Pair Chain.js](./646%20Maximum%20Length%20of%20Pair%20Chain.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-pair-chain/description/
 */

/**
 * @param {number[][]} pairs
 * @return {number}
 */
function findLongestChain(pairs) {
    pairs.sort((a, b)=>a[1] - b[1]);
    let [ans, pre] = [
        0,
        -Infinity
    ];
    for (const [a, b] of pairs){
        if (pre < a) {
            ++ans;
            pre = b;
        }
    }
    return ans;
}
```

### Go

> 源码：[646 Maximum Length of Pair Chain.go](./646%20Maximum%20Length%20of%20Pair%20Chain.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-of-pair-chain/description/

func findLongestChain(pairs [][]int) (ans int) {
	sort.Slice(pairs, func(i, j int) bool { return pairs[i][1] < pairs[j][1] })
	pre := math.MinInt
	for _, p := range pairs {
		if pre < p[0] {
			ans++
			pre = p[1]
		}
	}
	return
}
```

### Rust

> 源码：[646 Maximum Length of Pair Chain.rs](./646%20Maximum%20Length%20of%20Pair%20Chain.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-of-pair-chain/description/

impl Solution {
    pub fn find_longest_chain(mut pairs: Vec<Vec<i32>>) -> i32 {
        pairs.sort_by_key(|pair| pair[1]);
        let mut ans = 0;
        let mut pre = i32::MIN;
        for pair in pairs {
            let (a, b) = (pair[0], pair[1]);
            if pre < a {
                ans += 1;
                pre = b;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #646](https://leetcode.cn/problems/maximum-length-of-pair-chain/description/) · [LeetCode #646](https://leetcode.com/problems/maximum-length-of-pair-chain/description/)。

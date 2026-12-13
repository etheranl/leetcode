# [2178. 拆分成最多数目的正偶数之和 (Maximum Split of Positive Even Integers)](https://leetcode.cn/problems/maximum-split-of-positive-even-integers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-split-of-positive-even-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/) | 源码：[JavaScript](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.js) · [Go](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.go) · [Rust](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>finalSum</code>&nbsp;。请你将它拆分成若干个&nbsp;<strong>互不相同</strong> 的正偶数之和，且拆分出来的正偶数数目&nbsp;<strong>最多</strong>&nbsp;。</p>

<ul>
	<li>比方说，给你&nbsp;<code>finalSum = 12</code>&nbsp;，那么这些拆分是&nbsp;<strong>符合要求</strong> 的（互不相同的正偶数且和为&nbsp;<code>finalSum</code>）：<code>(2 + 10)</code>&nbsp;，<code>(2 + 4 + 6)</code>&nbsp;和&nbsp;<code>(4 + 8)</code>&nbsp;。它们中，<code>(2 + 4 + 6)</code>&nbsp;包含最多数目的整数。注意&nbsp;<code>finalSum</code>&nbsp;不能拆分成&nbsp;<code>(2 + 2 + 4 + 4)</code>&nbsp;，因为拆分出来的整数必须互不相同。</li>
</ul>

<p>请你返回一个整数数组，表示将整数拆分成 <strong>最多</strong> 数目的正偶数数组。如果没有办法将&nbsp;<code>finalSum</code>&nbsp;进行拆分，请你返回一个&nbsp;<strong>空</strong>&nbsp;数组。你可以按 <b>任意</b>&nbsp;顺序返回这些整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>finalSum = 12
<b>输出：</b>[2,4,6]
<b>解释：</b>以下是一些符合要求的拆分：<code>(2 + 10)<span style="">，</span></code><code>(2 + 4 + 6) </code>和 <code>(4 + 8) 。</code>
(2 + 4 + 6) 为最多数目的整数，数目为 3 ，所以我们返回 [2,4,6] 。
[2,6,4] ，[6,2,4] 等等也都是可行的解。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>finalSum = 7
<b>输出：</b>[]
<b>解释：</b>没有办法将 finalSum 进行拆分。
所以返回空数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>finalSum = 28
<b>输出：</b>[6,8,2,12]
<b>解释：</b>以下是一些符合要求的拆分：<code>(2 + 26)<span style="">，</span></code><code>(6 + 8 + 2 + 12)</code> 和 <code>(4 + 24) 。</code>
<code>(6 + 8 + 2 + 12)</code> 有最多数目的整数，数目为 4 ，所以我们返回 [6,8,2,12] 。
[10,2,4,12] ，[6,2,4,16] 等等也都是可行的解。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= finalSum &lt;= 10<sup>10</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 把偶数和拆成尽可能多的互异正偶数。奇数和无法拆。若预留较大的数，会减少个数。
>
> 从 $2,4,6,\ldots$ 依次取出，直到剩余不足下一个偶数，把余数加到最后一项。最后一项因此可能变大，但仍与前面互异，因为余数小于下一个未取偶数。
>
> 奇数直接返回空列表。

如果 $\textit{finalSum}$ 是奇数，那么无法拆分成若干个互不相同的正偶数之和，直接返回空数组。

否则，我们可以贪心地按照 $2, 4, 6, \cdots$ 的顺序拆分 $\textit{finalSum}$，直到 $\textit{finalSum}$ 无法再拆分出一个不同的正偶数为止，此时我们将剩余的 $\textit{finalSum}$ 加到最后一个正偶数上即可。

时间复杂度 $O(\sqrt{\textit{finalSum}})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Split an even total into as many distinct positive evens as possible. An odd total is impossible. Saving large values would reduce the count.
>
> Take $2,4,6,\ldots$ until the remainder is smaller than the next even, and add the remainder to the last term. That last term stays distinct because the remainder is less than the next unused even.
>
> Return an empty list when the total is odd.

If $\textit{finalSum}$ is odd, it cannot be split into the sum of several distinct positive even integers, so we directly return an empty array.

Otherwise, we can greedily split $\textit{finalSum}$ in the order of $2, 4, 6, \cdots$, until $\textit{finalSum}$ can no longer be split into a different positive even integer. At this point, we add the remaining $\textit{finalSum}$ to the last positive even integer.

The time complexity is $O(\sqrt{\textit{finalSum}})$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 finalSum"]) --> A{"finalSum 为奇数?"}
    A -->|"是"| B(["返回空数组 []"])
    A -->|"否"| C["初始化 ans = []，当前偶数 i = 2"]
    C --> D{"i ≤ finalSum?"}
    D -->|"是"| E["将 i 加入 ans，finalSum 减 i，i 加 2"]
    E --> D
    D -->|"否"| F["将剩余 finalSum 累加到 ans 末项"]
    F --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2178 Maximum Split of Positive Even Integers.js](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/
 */

/**
 * @param {number} finalSum
 * @return {number[]}
 */
function maximumEvenSplit(finalSum) {
    const ans = [];
    if (finalSum % 2 === 1) {
        return ans;
    }
    for(let i = 2; i <= finalSum; i += 2){
        ans.push(i);
        finalSum -= i;
    }
    ans[ans.length - 1] += finalSum;
    return ans;
}
```

### Go

> 源码：[2178 Maximum Split of Positive Even Integers.go](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/

func maximumEvenSplit(finalSum int64) (ans []int64) {
	if finalSum%2 == 1 {
		return
	}
	for i := int64(2); i <= finalSum; i += 2 {
		ans = append(ans, i)
		finalSum -= i
	}
	ans[len(ans)-1] += finalSum
	return
}
```

### Rust

> 源码：[2178 Maximum Split of Positive Even Integers.rs](./2178%20Maximum%20Split%20of%20Positive%20Even%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/

impl Solution {
    pub fn maximum_even_split(mut final_sum: i64) -> Vec<i64> {
        let mut ans = Vec::new();
        if final_sum % 2 != 0 {
            return ans;
        }
        let mut i = 2;
        while i <= final_sum {
            ans.push(i);
            final_sum -= i;
            i += 2;
        }
        if let Some(last) = ans.last_mut() {
            *last += final_sum;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2178](https://leetcode.cn/problems/maximum-split-of-positive-even-integers/description/) · [LeetCode #2178](https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/)。

# [2554. 从一个范围内选择最多整数 I (Maximum Number of Integers to Choose From a Range I)](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/) | 源码：[JavaScript](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.js) · [Go](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.go) · [Rust](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>banned</code>&nbsp;和两个整数&nbsp;<code>n</code> 和&nbsp;<code>maxSum</code>&nbsp;。你需要按照以下规则选择一些整数：</p>

<ul>
	<li>被选择整数的范围是&nbsp;<code>[1, n]</code>&nbsp;。</li>
	<li>每个整数 <strong>至多</strong>&nbsp;选择 <strong>一次</strong>&nbsp;。</li>
	<li>被选择整数不能在数组&nbsp;<code>banned</code>&nbsp;中。</li>
	<li>被选择整数的和不超过&nbsp;<code>maxSum</code>&nbsp;。</li>
</ul>

<p>请你返回按照上述规则 <strong>最多</strong>&nbsp;可以选择的整数数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>banned = [1,6,5], n = 5, maxSum = 6
<b>输出：</b>2
<b>解释：</b>你可以选择整数 2 和 4 。
2 和 4 在范围 [1, 5] 内，且它们都不在 banned 中，它们的和是 6 ，没有超过 maxSum 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>banned = [1,2,3,4,5,6,7], n = 8, maxSum = 1
<b>输出：</b>0
<b>解释：</b>按照上述规则无法选择任何整数。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>banned = [11], n = 7, maxSum = 50
<b>输出：</b>7
<b>解释：</b>你可以选择整数 1, 2, 3, 4, 5, 6 和 7 。
它们都在范围 [1, 7] 中，且都没出现在 banned 中，它们的和是 28 ，没有超过 maxSum 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= banned.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= banned[i], n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= maxSum &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 枚举

> **思考**
>
> 从 $[1,n]$ 中选尽可能多的互异整数，避开 $\textit{banned}$，且和不超过 $\textit{maxSum}$。选小数更利于多选，故从 $1$ 起贪心。
>
> $n\le 10^4$ 时枚举每个候选，用集合判禁并累加，和一旦超限即停。

我们用变量 $s$ 表示当前已经选择的整数的和，用变量 $\textit{ans}$ 表示当前已经选择的整数的个数。将数组 $\textit{banned}$ 转换为哈希表，方便判断某个整数是否不可选。

接下来，我们从 $1$ 开始枚举整数 $i$，如果 $s + i \leq \textit{maxSum}$ 且 $i$ 不在 $\textit{banned}$ 中，那么我们就可以选择整数 $i$，并将 $s$ 和 $\textit{ans}$ 分别加上 $i$ 和 $1$。

最终，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Greedy + Enumeration

> **Thinking**
>
> Pick as many distinct integers from $[1,n]$ as possible, skipping $\textit{banned}$, with sum at most $\textit{maxSum}$. Smaller values leave more room, so take them first.
>
> For $n\le 10^4$, walk $i=1,2,\ldots$, skip banned values via a set, and stop when the next $i$ would exceed the remaining sum.

We use the variable $s$ to represent the sum of the currently selected integers, and the variable $\textit{ans}$ to represent the number of currently selected integers. We convert the array $\textit{banned}$ into a hash table for easy determination of whether a certain integer is not selectable.

Next, we start enumerating the integer $i$ from $1$. If $s + i \leq \textit{maxSum}$ and $i$ is not in $\textit{banned}$, then we can select the integer $i$, and add $i$ and $1$ to $s$ and $\textit{ans}$ respectively.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入禁止数组 banned、上限 n 与 maxSum"]) --> A["将 banned 存入哈希集合 set"]
    A --> B["从小到大枚举整数 i = 1 至 n"]
    B --> C{"当前和 sum + i 大于 maxSum?"}
    C -->|"是"| Z(["超出总额停止枚举，返回计数 ans"])
    C -->|"否"| D{"整数 i 是否在集合 set 中?"}
    D -->|"是"| B
    D -->|"否"| E["选中 i：sum += i 且计数 ans 加 1"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2554 Maximum Number of Integers to Choose From a Range I.js](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/
 */

/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
function maxCount(banned, n, maxSum) {
    const set = new Set(banned);
    let sum = 0;
    let ans = 0;
    for(let i = 1; i <= n; i++){
        if (i + sum > maxSum) {
            break;
        }
        if (set.has(i)) {
            continue;
        }
        sum += i;
        ans++;
    }
    return ans;
}
```

### Go

> 源码：[2554 Maximum Number of Integers to Choose From a Range I.go](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/

func maxCount(banned []int, n int, maxSum int) (ans int) {
	ban := map[int]bool{}
	for _, x := range banned {
		ban[x] = true
	}
	s := 0
	for i := 1; i <= n && s+i <= maxSum; i++ {
		if !ban[i] {
			ans++
			s += i
		}
	}
	return
}
```

### Rust

> 源码：[2554 Maximum Number of Integers to Choose From a Range I.rs](./2554%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/

use std::collections::HashSet;
impl Solution {
    pub fn max_count(banned: Vec<i32>, n: i32, max_sum: i32) -> i32 {
        let mut set = banned.into_iter().collect::<HashSet<i32>>();
        let mut sum = 0;
        let mut ans = 0;
        for i in 1..=n {
            if sum + i > max_sum {
                break;
            }
            if set.contains(&i) {
                continue;
            }
            sum += i;
            ans += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2554](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/) · [LeetCode #2554](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/)。

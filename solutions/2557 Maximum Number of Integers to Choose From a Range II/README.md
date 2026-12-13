# [2557. 从一个范围内选择最多整数 II (Maximum Number of Integers to Choose From a Range II) 🔒](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/) | 源码：[JavaScript](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.js) · [Go](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.go) · [Rust](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>banned</code> 和两个整数 <code>n</code> 和 <code>maxSum</code>&nbsp;。你需要按照以下规则选择一些整数：</p>

<ul>
	<li>被选择整数的范围是 <code>[1, n]</code> 。</li>
	<li>每个整数 <strong>至多</strong> 选择 <strong>一次</strong> 。</li>
	<li>被选择整数不能在数组 <code>banned</code> 中。</li>
	<li>被选择整数的和不超过 <code>maxSum</code> 。</li>
</ul>

<p>请你返回按照上述规则 <strong>最多</strong> 可以选择的整数数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>banned = [1,4,6], n = 6, maxSum = 4
<strong>输出：</strong>1
<strong>解释：</strong>你可以选择整数 3 。
3 在范围 [1, 6] 内，且不在 banned 中，所选整数的和为 3 ，也没有超过 maxSum 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>banned = [4,3,5,6], n = 7, maxSum = 18
<strong>输出：</strong>3
<strong>解释：</strong>你可以选择整数 1, 2&nbsp;和 7 。
它们都在范围 [1, 7] 中，且都没出现在 banned 中，所选整数的和为 10 ，没有超过 maxSum 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= banned.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= banned[i] &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= maxSum &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：去重 + 排序 + 二分查找

> **思考**
>
> 题意与“范围 I”相同，但 $n$ 与 $\textit{maxSum}$ 大到不能从 $1$ 枚举到 $n$。
>
> 把 $0$ 与 $n+1$ 并入禁选集合并排序后，相邻禁选点之间是连续可选段。段内前 $t$ 个数的和为等差公式，对 $t$ 二分即可在对数时间内取满当前额度，从左向右直到和用尽。

我们可以在数组 `banned` 中加入 $0$ 和 $n + 1$，将数组 `banned` 去重并排序。

接下来，我们枚举数组 `banned` 中的每两个相邻元素 $i$ 和 $j$，那么可选的整数范围就是 $[i + 1, j - 1]$。二分枚举我们在此区间内能够选择的元素个数，找到最大的可选元素个数，然后将其加到 $\textit{ans}$ 中。同时在 $\textit{maxSum}$ 中减去这些元素的和。如果 $\textit{maxSum}$ 小于 $0$，那么我们跳出循环。返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{banned}$ 的长度。

## Solution Explanation (English)

### Solution 1: Deduplication + Sorting + Binary Search

> **Thinking**
>
> Same selection rules as Range I, but $n$ and $\textit{maxSum}$ are far too large to scan from $1$ to $n$.
>
> Insert $0$ and $n+1$ into the banned set and sort. Each gap is a contiguous interval; the sum of its first $t$ integers is arithmetic, so binary search finds the largest affordable $t$. Fill gaps left to right until the budget runs out.

We can add $0$ and $n + 1$ to the array `banned`, then deduplicate and sort the array `banned`.

Next, we enumerate every two adjacent elements $i$ and $j$ in the array `banned`. The range of selectable integers is $[i + 1, j - 1]$. We use binary search to enumerate the number of elements we can select in this range, find the maximum number of selectable elements, and then add it to $\textit{ans}$. At the same time, we subtract the sum of these elements from $\textit{maxSum}$. If $\textit{maxSum}$ is less than $0$, we break the loop. Return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{banned}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入禁选数组 banned、范围 n 与 maxSum"]) --> A["将 0 与 n+1 并入 banned 后去重排序"]
    A --> B["枚举相邻禁选点之间的连续可选区间"]
    B --> C["在区间内二分最大可选个数 t 使等差和不超余量"]
    C --> D["累加选中个数 t 并从剩余额度扣减对应总和"]
    D --> E{"段未取满或剩余额度耗尽?"}
    E -->|"是"| Z(["提前终止并返回最多可选择整数个数"])
    E -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2557 Maximum Number of Integers to Choose From a Range II.js](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/
 */

/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
var maxCount = function(banned, n, maxSum) {
  const initialLimit = Math.min(n, Math.floor((-1 + Math.sqrt(1 + 8 * maxSum)) / 2));
  const bannedNumbers = new Set(banned);
  let totalSum = Math.floor(initialLimit * (initialLimit + 1) / 2);
  let result = initialLimit;

  for (const bannedNumber of bannedNumbers) {
    if (bannedNumber <= initialLimit) {
      totalSum -= bannedNumber;
      result -= 1;
    }
  }

  for (let candidate = initialLimit + 1; candidate <= n; candidate++) {
    if (totalSum + candidate > maxSum) {
      return result;
    }

    if (!bannedNumbers.has(candidate)) {
      totalSum += candidate;
      result += 1;
    }
  }

  return result;
};
```

### Go

> 源码：[2557 Maximum Number of Integers to Choose From a Range II.go](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/

func maxCount(banned []int, n int, maxSum int64) (ans int) {
	banned = append(banned, []int{0, n + 1}...)
	sort.Ints(banned)
	ban := []int{}
	for i, x := range banned {
		if i > 0 && x == banned[i-1] {
			continue
		}
		ban = append(ban, x)
	}
	for k := 1; k < len(ban); k++ {
		i, j := ban[k-1], ban[k]
		left, right := 0, j-i-1
		for left < right {
			mid := (left + right + 1) >> 1
			if int64((i+1+i+mid)*mid/2) <= maxSum {
				left = mid
			} else {
				right = mid - 1
			}
		}
		ans += left
		maxSum -= int64((i + 1 + i + left) * left / 2)
		if maxSum <= 0 {
			break
		}
	}
	return
}
```

### Rust

> 源码：[2557 Maximum Number of Integers to Choose From a Range II.rs](./2557%20Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/

impl Solution {
    pub fn max_count(banned: Vec<i32>, n: i32, mut max_sum: i64) -> i32 {
        let n64 = n as i64;
        let mut ban: Vec<i64> = banned
            .into_iter()
            .map(|x| x as i64)
            .filter(|&x| x >= 1 && x <= n64)
            .collect();
        ban.push(0);
        ban.push(n64 + 1);
        ban.sort_unstable();
        ban.dedup();

        let mut ans = 0i64;
        for w in ban.windows(2) {
            let (i, j) = (w[0], w[1]);
            let mut left = 0i64;
            let mut right = j - i - 1;
            while left < right {
                let mid = (left + right + 1) >> 1;
                let sum = ((i + 1 + i + mid) as i128) * (mid as i128) / 2;
                if sum <= max_sum as i128 {
                    left = mid;
                } else {
                    right = mid - 1;
                }
            }
            ans += left;
            max_sum -= (i + 1 + i + left) * left / 2;
            if max_sum <= 0 {
                break;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2557](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/) · [LeetCode #2557](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/)。

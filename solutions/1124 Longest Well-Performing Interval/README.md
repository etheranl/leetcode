# [1124. 表现良好的最长时间段 (Longest Well-Performing Interval)](https://leetcode.cn/problems/longest-well-performing-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`哈希表`、`前缀和`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-well-performing-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-well-performing-interval/description/) | 源码：[JavaScript](./1124%20Longest%20Well-Performing%20Interval.js) · [Go](./1124%20Longest%20Well-Performing%20Interval.go) · [Rust](./1124%20Longest%20Well-Performing%20Interval.rs)

## 题目描述

<p>给你一份工作时间表&nbsp;<code>hours</code>，上面记录着某一位员工每天的工作小时数。</p>

<p>我们认为当员工一天中的工作小时数大于&nbsp;<code>8</code> 小时的时候，那么这一天就是「<strong>劳累的一天</strong>」。</p>

<p>所谓「表现良好的时间段」，意味在这段时间内，「劳累的天数」是严格<strong> 大于</strong>「不劳累的天数」。</p>

<p>请你返回「表现良好时间段」的最大长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>hours = [9,9,6,0,6,6,9]
<strong>输出：</strong>3
<strong>解释：</strong>最长的表现良好时间段是 [9,9,6]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>hours = [6,6,6]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hours.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= hours[i] &lt;= 16</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 把 $>8$ 记为 $+1$，否则 $-1$，区间劳累日更多当且仅当前缀和 $s_j-s_i>0$。枚举所有 $(i,j)$ 为平方级。
>
> $s>0$ 时从起点到当前位置整段合法；否则只需找到更早出现的 $s-1$，使区间和恰为 $1$。哈希表记录每个前缀和首次下标，保证区间尽量长。

我们可以利用前缀和的思想，维护一个变量 $s$，表示从下标 $0$ 到当前下标的这一段，「劳累的天数」与「不劳累的天数」的差值。如果 $s$ 大于 $0$，说明从下标 $0$ 到当前下标的这一段，满足「表现良好的时间段」。另外，用哈希表 $\textit{pos}$ 记录每个 $s$ 第一次出现的下标。

接下来，我们遍历数组 $\textit{hours}$，对于每个下标 $i$：

- 如果 $\textit{hours}[i] \gt 8$，我们就让 $s$ 加 $1$，否则减 $1$。
- 如果 $s$ 大于 $0$，说明从下标 $0$ 到当前下标的这一段，满足「表现良好的时间段」，我们更新结果 $\textit{ans} = i + 1$。否则，如果 $s - 1$ 在哈希表 $\textit{pos}$ 中，记 $j = \textit{pos}[s - 1]$，说明从下标 $j + 1$ 到当前下标 $i$ 的这一段，满足「表现良好的时间段」，我们更新结果 $\textit{ans} = \max(\textit{ans}, i - j)$。
- 然后，如果 $s$ 不在哈希表 $\textit{pos}$ 中，我们就记录 $\textit{pos}[s] = i$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{hours}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> Map $>8$ to $+1$ and the rest to $-1$. A well-performing interval is a prefix-sum pair with $s_j-s_i>0$. Trying every pair is quadratic.
>
> If $s>0$, the whole prefix works. Otherwise we only need an earlier $s-1$, so the segment sums to $1$. A map stores the first index of each prefix sum to keep that segment as long as possible.

We can use the idea of prefix sum, maintaining a variable $s$, which represents the difference between the number of "tiring days" and "non-tiring days" from index $0$ to the current index. If $s$ is greater than $0$, it means that the segment from index $0$ to the current index is a "well-performing time period". In addition, we use a hash table $\textit{pos}$ to record the first occurrence index of each $s$.

Next, we traverse the $\textit{hours}$ array, for each index $i$:

- If $\textit{hours}[i] > 8$, we increment $s$ by $1$, otherwise we decrement $s$ by $1$.
- If $s > 0$, it means that the segment from index $0$ to the current index $i$ is a "well-performing time period", we update the result $\textit{ans} = i + 1$. Otherwise, if $s - 1$ is in the hash table $\textit{pos}$, let $j = \textit{pos}[s - 1]$, it means that the segment from index $j + 1$ to the current index $i$ is a "well-performing time period", we update the result $\textit{ans} = \max(\textit{ans}, i - j)$.
- Then, if $s$ is not in the hash table $\textit{pos}$, we record $\textit{pos}[s] = i$.

After the traversal, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{hours}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入工作时长数组 hours"]) --> A["遍历元素, 大于 8 计 +1 否则 -1"]
    A --> B["累加当前前缀和 score"]
    B --> C{"score 大于 0?"}
    C -->|"是"| D["更新最长区间为 i + 1"]
    C -->|"否"| E["未记录则存入 seen[score] = i"]
    E --> F{"seen 中存在 score - 1?"}
    F -->|"是"| G["用 i - seen[score - 1] 更新最大值"]
    F -->|"否"| A
    D --> A
    G --> Z(["遍历结束返回最长长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1124 Longest Well-Performing Interval.js](./1124%20Longest%20Well-Performing%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-well-performing-interval/description/
 */

/**
 * @param {number[]} hours
 * @return {number}
 */
var longestWPI = function(hours) {
  let result = 0;
  let score = 0;
  const seen = new Map();

  for (let i = 0; i < hours.length; i++) {
    score += hours[i] > 8 ? 1 : -1;

    if (score > 0) {
      result = i + 1;
    } else {
      if (!seen.has(score)) {
        seen.set(score, i);
      }
      if (seen.has(score - 1)) {
        result = Math.max(result, i - seen.get(score - 1));
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1124 Longest Well-Performing Interval.go](./1124%20Longest%20Well-Performing%20Interval.go)

```go
// @desc see:https://leetcode.com/problems/longest-well-performing-interval/description/

func longestWPI(hours []int) (ans int) {
	s := 0
	pos := map[int]int{}
	for i, x := range hours {
		if x > 8 {
			s++
		} else {
			s--
		}
		if s > 0 {
			ans = i + 1
		} else if j, ok := pos[s-1]; ok {
			ans = max(ans, i-j)
		}
		if _, ok := pos[s]; !ok {
			pos[s] = i
		}
	}
	return
}
```

### Rust

> 源码：[1124 Longest Well-Performing Interval.rs](./1124%20Longest%20Well-Performing%20Interval.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-well-performing-interval/description/

impl Solution {
    pub fn longest_wpi(hours: Vec<i32>) -> i32 {
        let mut sums = hours;
        let mut sum = 0;

        for target in &mut sums {
            sum += if *target <= 8 { -1 } else { 1 };
            *target = sum;
        }

        let mut stack = Vec::new();
        let mut max_sum = i32::MIN;
        let mut result = 0;
        let mut i = sums.len() as i32;

        for &sum in sums.iter().rev() {
            i -= 1;

            if sum > max_sum {
                if sum > 0 {
                    result = i + 1;

                    break;
                }

                max_sum = sum;
                stack.push((i, sum));
            }
        }

        let mut min_sum = i32::MAX;

        'outer: for (i, &sum) in (0..).zip(&sums) {
            if sum < min_sum {
                min_sum = sum;

                loop {
                    if let Some(&(j, top)) = stack.last() {
                        if top > sum {
                            result = result.max(j - i);

                            stack.pop();
                        } else {
                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1124](https://leetcode.cn/problems/longest-well-performing-interval/description/) · [LeetCode #1124](https://leetcode.com/problems/longest-well-performing-interval/description/)。

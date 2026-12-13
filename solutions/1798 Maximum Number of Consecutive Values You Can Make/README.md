# [1798. 你能构造出连续值的最大数目 (Maximum Number of Consecutive Values You Can Make)](https://leetcode.cn/problems/maximum-number-of-consecutive-values-you-can-make/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-consecutive-values-you-can-make/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/) | 源码：[JavaScript](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.js) · [Go](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.go) · [Rust](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>coins</code> ，它代表你拥有的 <code>n</code> 个硬币。第 <code>i</code> 个硬币的值为 <code>coins[i]</code> 。如果你从这些硬币中选出一部分硬币，它们的和为 <code>x</code> ，那么称，你可以 <strong>构造</strong> 出 <code>x</code> 。</p>

<p>请返回从 <code>0</code> 开始（<strong>包括</strong> <code>0</code> ），你最多能 <strong>构造</strong> 出多少个连续整数。</p>

<p>你可能有多个相同值的硬币。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>coins = [1,3]
<b>输出：</b>2
<strong>解释：</strong>你可以得到以下这些值：
- 0：什么都不取 []
- 1：取 [1]
从 0 开始，你可以构造出 2 个连续整数。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>coins = [1,1,1,4]
<b>输出：</b>8
<strong>解释：</strong>你可以得到以下这些值：
- 0：什么都不取 []
- 1：取 [1]
- 2：取 [1,1]
- 3：取 [1,1,1]
- 4：取 [4]
- 5：取 [4,1]
- 6：取 [4,1,1]
- 7：取 [4,1,1,1]
从 0 开始，你可以构造出 8 个连续整数。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,10,3,1]
<b>输出：</b>20</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>coins.length == n</code></li>
	<li><code>1 <= n <= 4 * 10<sup>4</sup></code></li>
	<li><code>1 <= coins[i] <= 4 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 用硬币的子集和去覆盖从 $0$ 起的一段连续整数，求这段能延伸到多长。若能做出 $[0,\textit{ans})$，再加入 $v\le \textit{ans}$ 的硬币可将区间扩到 $[0,\textit{ans}+v)$。
>
> 硬币排序后从小到大吃进：一旦 $v>\textit{ans}$ 出现空洞，停止。最终 $\textit{ans}$ 即为从 $0$ 起连续可构造的个数。

我们先对数组进行排序。然后定义 $\textit{ans}$ 表示当前能够构造的连续整数的个数，初始化为 $1$。

遍历数组，对于当前遍历到的元素 $v$，如果 $v \gt \textit{ans}$，说明无法构造出 $\textit{ans}+1$ 个连续的整数，因此直接跳出循环，返回 $\textit{ans}$ 即可。否则，说明可以构造出 $\textit{ans}+v$ 个连续的整数，因此更新 $\textit{ans}$ 为 $\textit{ans}+v$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Subset sums of the coins should cover a prefix of the nonnegative integers. If $[0,\textit{ans})$ is already feasible, a coin $v\le \textit{ans}$ extends it to $[0,\textit{ans}+v)$.
>
> Sort the coins and absorb them from small to large; stop at the first $v>\textit{ans}$, which would leave a hole. The final $\textit{ans}$ is the length of the prefix.

First, we sort the array. Then we define $\textit{ans}$ as the current number of consecutive integers that can be constructed, initialized to $1$.

We traverse the array, for the current element $v$, if $v > \textit{ans}$, it means that we cannot construct $\textit{ans}+1$ consecutive integers, so we directly break the loop and return $\textit{ans}$. Otherwise, it means that we can construct $\textit{ans}+v$ consecutive integers, so we update $\textit{ans}$ to $\textit{ans}+v$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入硬币数组 coins"]) --> A["将硬币面值升序排序"]
    A --> B["初始化可覆盖上界 ans = 1，即区间 [0, ans)"]
    B --> C["依次遍历硬币面值 v"]
    C --> D{"v 大于 ans?"}
    D -->|"是"| Z(["出现无法填补的空洞，跳出并返回 ans"])
    D -->|"否"| E["区间扩展: ans = ans + v"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1798 Maximum Number of Consecutive Values You Can Make.js](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/
 */

/**
 * @param {number[]} coins
 * @return {number}
 */
function getMaximumConsecutive(coins) {
    coins.sort((a, b)=>a - b);
    let ans = 1;
    for (const v of coins){
        if (v > ans) {
            break;
        }
        ans += v;
    }
    return ans;
}
```

### Go

> 源码：[1798 Maximum Number of Consecutive Values You Can Make.go](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/

func getMaximumConsecutive(coins []int) int {
	sort.Ints(coins)
	ans := 1
	for _, v := range coins {
		if v > ans {
			break
		}
		ans += v
	}
	return ans
}
```

### Rust

> 源码：[1798 Maximum Number of Consecutive Values You Can Make.rs](./1798%20Maximum%20Number%20of%20Consecutive%20Values%20You%20Can%20Make.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/

// See <https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/discuss/1118770/JavaC%2B%2BPython-Accumulate-the-Coins>.

impl Solution {
    pub fn get_maximum_consecutive(coins: Vec<i32>) -> i32 {
        let mut coins = coins;

        coins.sort_unstable();

        let mut result = 1;

        for coin in coins {
            if coin > result {
                break;
            }

            result += coin;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1798](https://leetcode.cn/problems/maximum-number-of-consecutive-values-you-can-make/description/) · [LeetCode #1798](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/)。

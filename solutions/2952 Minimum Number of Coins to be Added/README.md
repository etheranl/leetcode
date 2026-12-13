# [2952. 需要添加的硬币的最小数量 (Minimum Number of Coins to be Added)](https://leetcode.cn/problems/minimum-number-of-coins-to-be-added/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-coins-to-be-added/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/description/) | 源码：[JavaScript](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.js) · [Go](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.go) · [Rust](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.rs)

## 题目描述

<p>给你一个下标从 <strong>0 </strong>开始的整数数组 <code>coins</code>，表示可用的硬币的面值，以及一个整数 <code>target</code> 。</p>

<p>如果存在某个 <code>coins</code> 的子序列总和为 <code>x</code>，那么整数 <code>x</code> 就是一个 <strong>可取得的金额 </strong>。</p>

<p>返回需要添加到数组中的<strong> 任意面值 </strong>硬币的 <strong>最小数量 </strong>，使范围 <code>[1, target]</code> 内的每个整数都属于 <strong>可取得的金额</strong> 。</p>

<p>数组的 <strong>子序列</strong> 是通过删除原始数组的一些（<strong>可能不删除</strong>）元素而形成的新的 <strong>非空</strong> 数组，删除过程不会改变剩余元素的相对位置。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>coins = [1,4,10], target = 19
<strong>输出：</strong>2
<strong>解释：</strong>需要添加面值为 2 和 8 的硬币各一枚，得到硬币数组 [1,2,4,8,10] 。
可以证明从 1 到 19 的所有整数都可由数组中的硬币组合得到，且需要添加到数组中的硬币数目最小为 2 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>coins = [1,4,10,5,7,19], target = 19
<strong>输出：</strong>1
<strong>解释：</strong>只需要添加一枚面值为 2 的硬币，得到硬币数组 [1,2,4,5,7,10,19] 。
可以证明从 1 到 19 的所有整数都可由数组中的硬币组合得到，且需要添加到数组中的硬币数目最小为 1 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>coins = [1,1,1], target = 20
<strong>输出：</strong>3
<strong>解释：</strong>
需要添加面值为 4 、8 和 16 的硬币各一枚，得到硬币数组 [1,1,1,4,8,16] 。 
可以证明从 1 到 20 的所有整数都可由数组中的硬币组合得到，且需要添加到数组中的硬币数目最小为 3 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= coins.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= coins[i] &lt;= target</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 构造

> **思考**
>
> 要用现有及新加的硬币凑出 $[1,\textit{target}]$。若已能表示 $[0,s-1]$，加入 $x \le s$ 可将区间扩到 $s+x-1$；若下一个硬币太大，则必须先补一枚 $s$，区间翻倍。这是构造完全覆盖的经典贪心。
>
> 硬币先排序，指针只前进。 $s \le \textit{target}$ 时循环，每次要么吃掉当前硬币，要么 $s \leftarrow 2s$ 并计数。

我们不妨假设当前需要构造的金额为 $s$，且我们已经构造出了 $[0,...,s-1]$ 内的所有金额。如果此时有一个新的硬币 $x$，我们把它加入到数组中，可以构造出 $[x, s+x-1]$ 内的所有金额。

接下来，分类讨论：

- 如果 $x \le s$，那么我们可以将上面两个区间合并，得到 $[0, s+x-1]$ 内的所有金额。
- 如果 $x \gt s$，那么我们就需要添加一个面值为 $s$ 的硬币，这样可以构造出 $[0, 2s-1]$ 内的所有金额。然后我们再考虑 $x$ 和 $s$ 的大小关系，继续分析。

因此，我们将数组 $\textit{coins}$ 按照升序排序，然后从小到大遍历数组中的硬币。对于每个硬币 $x$，我们进行上述分类讨论，直到 $s > \textit{target}$ 为止。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Construction

> **Thinking**
>
> We must form every value in $[1,\textit{target}]$ with the given coins plus extras. If $[0,s-1]$ is already covered, a new $x \le s$ extends the range to $s+x-1$; if the next coin is larger, we must insert $s$ and double the range. This is the standard covering greedy.
>
> Sort the coins and advance a pointer. While $s \le \textit{target}$, either absorb the next coin or set $s \leftarrow 2s$ and increment the answer.

Suppose the current amount we need to construct is $s$, and we have already constructed all amounts in $[0,...,s-1]$. If there is a new coin $x$, we add it to the array, which can construct all amounts in $[x, s+x-1]$.

Next, we discuss in two cases:

- If $x \le s$, then we can merge the two intervals above to get all amounts in $[0, s+x-1]$.
- If $x \gt s$, then we need to add a coin with a face value of $s$, so that we can construct all amounts in $[0, 2s-1]$. Then we consider the size relationship between $x$ and $s$ and continue to analyze.

Therefore, we sort the array $\textit{coins}$ in ascending order, and then traverse the coins in the array from small to large. For each coin $x$, we discuss in the above two cases until $s > \textit{target}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 coins 与 target"]) --> A["对 coins 升序排序，设可凑上界 s=1、ans=0、i=0"]
    A --> B{"s ≤ target?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"i 小于 n 且 coins[i] ≤ s?"}
    C -->|"是"| D["吞并硬币：s += coins[i++]"]
    C -->|"否"| E["补充面值 s：s ×= 2，ans++"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2952 Minimum Number of Coins to be Added.js](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-coins-to-be-added/description/
 */

/**
 * @param {number[]} coins
 * @param {number} target
 * @return {number}
 */
function minimumAddedCoins(coins, target) {
    coins.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0, s = 1; s <= target;){
        if (i < coins.length && coins[i] <= s) {
            s += coins[i++];
        } else {
            s <<= 1;
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2952 Minimum Number of Coins to be Added.go](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-to-be-added/description/

func minimumAddedCoins(coins []int, target int) (ans int) {
	slices.Sort(coins)
	for i, s := 0, 1; s <= target; {
		if i < len(coins) && coins[i] <= s {
			s += coins[i]
			i++
		} else {
			s <<= 1
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2952 Minimum Number of Coins to be Added.rs](./2952%20Minimum%20Number%20of%20Coins%20to%20be%20Added.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-to-be-added/description/

impl Solution {
    pub fn minimum_added_coins(coins: Vec<i32>, target: i32) -> i32 {
        let mut coins = coins.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let target = target.cast_unsigned();

        coins.sort_unstable();

        let mut reachable = 0;
        let mut result = 0;

        for coin in coins {
            while reachable + 1 < coin {
                result += 1;
                reachable = reachable * 2 + 1;

                if reachable >= target {
                    return result;
                }
            }

            reachable += coin;

            if reachable >= target {
                return result;
            }
        }

        loop {
            result += 1;
            reachable = reachable * 2 + 1;

            if reachable >= target {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2952](https://leetcode.cn/problems/minimum-number-of-coins-to-be-added/description/) · [LeetCode #2952](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/description/)。

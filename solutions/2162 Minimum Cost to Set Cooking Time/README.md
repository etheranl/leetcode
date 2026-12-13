# [2162. 设置时间的最少代价 (Minimum Cost to Set Cooking Time)](https://leetcode.cn/problems/minimum-cost-to-set-cooking-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-set-cooking-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/) | 源码：[JavaScript](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.js) · [Go](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.go) · [Rust](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.rs)

## 题目描述

<p>常见的微波炉可以设置加热时间，且加热时间满足以下条件：</p>

<ul>
	<li>至少为 <code>1</code>&nbsp;秒钟。</li>
	<li>至多为&nbsp;<code>99</code>&nbsp;分&nbsp;<code>99</code>&nbsp;秒。</li>
</ul>

<p>你可以 <strong>最多</strong>&nbsp;输入&nbsp;<strong>4 个数字</strong>&nbsp;来设置加热时间。如果你输入的位数不足 4 位，微波炉会自动加 <strong>前缀</strong>&nbsp;<strong>0</strong>&nbsp;来补足 4 位。微波炉会将设置好的四位数中，<strong>前</strong>&nbsp;两位当作分钟数，<strong>后</strong>&nbsp;两位当作秒数。它们所表示的总时间就是加热时间。比方说：</p>

<ul>
	<li>你输入&nbsp;<code>9</code> <code>5</code> <code>4</code>&nbsp;（三个数字），被自动补足为&nbsp;<code>0954</code>&nbsp;，并表示&nbsp;<code>9</code>&nbsp;分&nbsp;<code>54</code>&nbsp;秒。</li>
	<li>你输入&nbsp;<code>0</code> <code>0</code> <code>0</code> <code>8</code>&nbsp;（四个数字），表示&nbsp;<code>0</code>&nbsp;分&nbsp;<code>8</code>&nbsp;秒。</li>
	<li>你输入&nbsp;<code>8</code> <code>0</code> <code>9</code> <code>0</code>&nbsp;，表示&nbsp;<code>80</code>&nbsp;分&nbsp;<code>90</code>&nbsp;秒。</li>
	<li>你输入&nbsp;<code>8</code> <code>1</code> <code>3</code> <code>0</code>&nbsp;，表示&nbsp;<code>81</code>&nbsp;分&nbsp;<code>30</code>&nbsp;秒。</li>
</ul>

<p>给你整数&nbsp;<code>startAt</code>&nbsp;，<code>moveCost</code>&nbsp;，<code>pushCost</code>&nbsp;和&nbsp;<code>targetSeconds</code>&nbsp;。<strong>一开始</strong>，你的手指在数字&nbsp;<code>startAt</code>&nbsp;处。将手指移到<strong>&nbsp;任何其他数字</strong>&nbsp;，需要花费&nbsp;<code>moveCost</code>&nbsp;的单位代价。<strong>每</strong>&nbsp;输入你手指所在位置的数字一次，需要花费&nbsp;<code>pushCost</code>&nbsp;的单位代价。</p>

<p>要设置&nbsp;<code>targetSeconds</code>&nbsp;秒的加热时间，可能会有多种设置方法。你想要知道这些方法中，总代价最小为多少。</p>

<p>请你能返回设置&nbsp;<code>targetSeconds</code>&nbsp;秒钟加热时间需要花费的最少代价。</p>

<p>请记住，虽然微波炉的秒数最多可以设置到 <code>99</code>&nbsp;秒，但一分钟等于&nbsp;<code>60</code>&nbsp;秒。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1.png" style="width: 506px; height: 210px;"></p>

<pre><b>输入：</b>startAt = 1, moveCost = 2, pushCost = 1, targetSeconds = 600
<b>输出：</b>6
<b>解释：</b>以下为设置加热时间的所有方法。
- 1 0 0 0 ，表示 10 分 0 秒。
&nbsp; 手指一开始就在数字 1 处，输入 1 （代价为 1），移到 0 处（代价为 2），输入 0（代价为 1），输入 0（代价为 1），输入 0（代价为 1）。
&nbsp; 总代价为：1 + 2 + 1 + 1 + 1 = 6 。这是所有方案中的最小代价。
- 0 9 6 0，表示 9 分 60 秒。它也表示 600 秒。
&nbsp; 手指移到 0 处（代价为 2），输入 0 （代价为 1），移到 9 处（代价为 2），输入 9（代价为 1），移到 6 处（代价为 2），输入 6（代价为 1），移到 0 处（代价为 2），输入 0（代价为 1）。
&nbsp; 总代价为：2 + 1 + 2 + 1 + 2 + 1 + 2 + 1 = 12 。
- 9 6 0，微波炉自动补全为 0960 ，表示 9 分 60 秒。
&nbsp; 手指移到 9 处（代价为 2），输入 9 （代价为 1），移到 6 处（代价为 2），输入 6（代价为 1），移到 0 处（代价为 2），输入 0（代价为 1）。
&nbsp; 总代价为：2 + 1 + 2 + 1 + 2 + 1 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/2.png" style="width: 505px; height: 73px;"></p>

<pre><b>输入：</b>startAt = 0, moveCost = 1, pushCost = 2, targetSeconds = 76
<b>输出：</b>6
<b>解释：</b>最优方案为输入两个数字 7 6，表示 76 秒。
手指移到 7 处（代价为 1），输入 7 （代价为 2），移到 6 处（代价为 1），输入 6（代价为 2）。总代价为：1 + 2 + 1 + 2 = 6
其他可行方案为 0076 ，076 ，0116 和 116 ，但是它们的代价都比 6 大。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= startAt &lt;= 9</code></li>
	<li><code>1 &lt;= moveCost, pushCost &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= targetSeconds &lt;= 6039</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 微波炉用四位分钟与秒显示，同一秒数可写成 $m$ 分 $s$ 秒或 $m-1$ 分 $s+60$ 秒（需仍在两位范围内）。代价由指针移动与按键组成，枚举合法四位序列即可。
>
> 对一种 $(m,s)$ 去掉前导零后，从 $\textit{startAt}$ 起模拟每位是否换指并累加 $\textit{moveCost}$、 $\textit{pushCost}$。
>
> 取 $\texttt{f}(m,s)$ 与 $\texttt{f}(m-1,s+60)$ 的较小值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The cooker shows four digits of minutes and seconds. The same duration may be $m$ minutes $s$ seconds or $m-1$ minutes $s+60$ seconds, provided both stay in two-digit ranges. Cost is finger moves plus key presses, so we evaluate the legal encodings.
>
> For a pair $(m,s)$, drop leading zeros and walk the digits from $\textit{startAt}$, adding $\textit{moveCost}$ on a change and $\textit{pushCost}$ every press.
>
> Return the smaller of $\texttt{f}(m,s)$ and $\texttt{f}(m-1,s+60)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startAt、moveCost、pushCost 与 targetSeconds"]) --> A["计算标准分秒 (m, s) = (target/60, target%60)"]
    A --> B["若 m ≥ 1 且 s + 60 ≤ 99, 构造备选 (m - 1, s + 60)"]
    B --> C["对合法方案生成四位数去掉前导零, 从 startAt 起步模拟按键"]
    C --> D["若键位变化累加 moveCost, 每次按压累加 pushCost"]
    D --> Z(["返回所有合法表示中的最小总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2162 Minimum Cost to Set Cooking Time.js](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/
 */

/**
 * @param {number} startAt
 * @param {number} moveCost
 * @param {number} pushCost
 * @param {number} targetSeconds
 * @return {number}
 */
var minCostSetTime = function(startAt, moveCost, pushCost, targetSeconds) {
  const minutes1 = Math.floor(targetSeconds / 60);
  const seconds1 = targetSeconds % 60;
  let result = Infinity;

  if (minutes1 <= 99) {
    const digits1 = getDigits(minutes1, seconds1);
    result = Math.min(result, calculateCost(digits1));
  }

  const minutes2 = Math.floor(targetSeconds / 60) - 1;
  const seconds2 = targetSeconds % 60 + 60;
  if (minutes2 >= 0 && minutes2 <= 99 && seconds2 <= 99) {
    const digits2 = getDigits(minutes2, seconds2);
    result = Math.min(result, calculateCost(digits2));
  }

  return result;

  function calculateCost(digits) {
    let totalCost = 0;
    let currentDigit = startAt;

    for (const digit of digits) {
      if (digit !== currentDigit) {
        totalCost += moveCost;
        currentDigit = digit;
      }
      totalCost += pushCost;
    }

    return totalCost;
  }

  function getDigits(minutes, seconds) {
    const result = [];

    if (minutes > 0) {
      if (minutes >= 10) {
        result.push(Math.floor(minutes / 10));
      }
      result.push(minutes % 10);
    }

    if (minutes > 0 || seconds >= 10) {
      result.push(Math.floor(seconds / 10));
    }

    result.push(seconds % 10);

    return result;
  }
};
```

### Go

> 源码：[2162 Minimum Cost to Set Cooking Time.go](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/

func minCostSetTime(startAt int, moveCost int, pushCost int, targetSeconds int) int {
	m, s := targetSeconds/60, targetSeconds%60
	f := func(m, s int) int {
		if m < 0 || m > 99 || s < 0 || s > 99 {
			return 0x3f3f3f3f
		}
		arr := []int{m / 10, m % 10, s / 10, s % 10}
		i := 0
		for ; i < 4 && arr[i] == 0; i++ {
		}
		t := 0
		prev := startAt
		for ; i < 4; i++ {
			if arr[i] != prev {
				t += moveCost
			}
			t += pushCost
			prev = arr[i]
		}
		return t
	}
	return min(f(m, s), f(m-1, s+60))
}
```

### Rust

> 源码：[2162 Minimum Cost to Set Cooking Time.rs](./2162%20Minimum%20Cost%20to%20Set%20Cooking%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/

impl Solution {
    fn check_cost(mut current: u8, move_cost: u32, push_cost: u32, d0: u8, d1: u8, d2: u8, d3: u8) -> u32 {
        let mut result = 0;

        let mut press = |digit| {
            result += push_cost;

            if current != digit {
                current = digit;
                result += move_cost;
            }
        };

        'b4: {
            'b3: {
                'b2: {
                    if d0 == 0 {
                        if d1 == 0 {
                            if d2 == 0 {
                                break 'b4;
                            }

                            break 'b3;
                        }

                        break 'b2;
                    }

                    press(d0);
                }

                press(d1);
            }

            press(d2);
        }

        press(d3);

        result
    }

    pub fn min_cost_set_time(start_at: i32, move_cost: i32, push_cost: i32, target_seconds: i32) -> i32 {
        let (start_at, move_cost, push_cost, target_seconds) = (
            start_at as u8,
            move_cost.cast_unsigned(),
            push_cost.cast_unsigned(),
            target_seconds as u16,
        );

        let minutes = (target_seconds / 60) as u8;
        let seconds = (target_seconds % 60) as u8;
        let mut m0 = minutes / 10;
        let mut m1 = minutes % 10;
        let mut s0 = seconds / 10;
        let s1 = seconds % 10;

        let mut result = if target_seconds < 6000 {
            Self::check_cost(start_at, move_cost, push_cost, m0, m1, s0, s1)
        } else {
            u32::MAX
        };

        if target_seconds >= 60 && s0 < 4 {
            s0 += 6;

            if m1 == 0 {
                m1 = 9;
                m0 -= 1;
            } else {
                m1 -= 1;
            }

            result = result.min(Self::check_cost(start_at, move_cost, push_cost, m0, m1, s0, s1));
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2162](https://leetcode.cn/problems/minimum-cost-to-set-cooking-time/description/) · [LeetCode #2162](https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/)。

# [860. 柠檬水找零 (Lemonade Change)](https://leetcode.cn/problems/lemonade-change/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/lemonade-change/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lemonade-change/description/) | 源码：[JavaScript](./860%20Lemonade%20Change.js) · [Go](./860%20Lemonade%20Change.go) · [Rust](./860%20Lemonade%20Change.rs)

## 题目描述

<p>在柠檬水摊上，每一杯柠檬水的售价为&nbsp;<code>5</code>&nbsp;美元。顾客排队购买你的产品，（按账单 <code>bills</code> 支付的顺序）一次购买一杯。</p>

<p>每位顾客只买一杯柠檬水，然后向你付 <code>5</code> 美元、<code>10</code> 美元或 <code>20</code> 美元。你必须给每个顾客正确找零，也就是说净交易是每位顾客向你支付 <code>5</code> 美元。</p>

<p>注意，一开始你手头没有任何零钱。</p>

<p>给你一个整数数组 <code>bills</code> ，其中 <code>bills[i]</code> 是第 <code>i</code> 位顾客付的账。如果你能给每位顾客正确找零，返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>bills = [5,5,5,10,20]
<strong>输出：</strong>true
<strong>解释：
</strong>前 3 位顾客那里，我们按顺序收取 3 张 5 美元的钞票。
第 4 位顾客那里，我们收取一张 10 美元的钞票，并返还 5 美元。
第 5 位顾客那里，我们找还一张 10 美元的钞票和一张 5 美元的钞票。
由于所有客户都得到了正确的找零，所以我们输出 true。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>bills = [5,5,10,10,20]
<strong>输出：</strong>false
<strong>解释：</strong>
前 2 位顾客那里，我们按顺序收取 2 张 5 美元的钞票。
对于接下来的 2 位顾客，我们收取一张 10 美元的钞票，然后返还 5 美元。
对于最后一位顾客，我们无法退回 15 美元，因为我们现在只有两张 10 美元的钞票。
由于不是每位顾客都得到了正确的找零，所以答案是 false。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= bills.length &lt;= 10<sup>5</sup></code></li>
	<li><code>bills[i]</code>&nbsp;不是&nbsp;<code>5</code>&nbsp;就是&nbsp;<code>10</code>&nbsp;或是&nbsp;<code>20</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 模拟

> **思考**
>
> 只有 $5$、 $10$、 $20$，找零必须用手头已有的钞票。 $n\le 10^5$，应贪心：收 $20$ 时优先配一张 $10$ 加一张 $5$，否则三张 $5$。
>
> 维护 $5$ 与 $10$ 的张数，任一步 $5$ 变为负数即失败。无需保存整段交易历史。

我们从前往后遍历账单数组 $\textit{bills}$，对于当前遍历到的账单：

- 如果是 $5$ 美元，那么直接收下即可；
- 如果是 $10$ 美元，那么需要找零 $5$ 美元；
- 如果是 $20$ 美元，那么需要找零 $15$ 美元，此时有两种找零方式：找零 $1$ 张 $10$ 美元 + $1$ 张 $5$ 美元；找零 $3$ 张 $5$ 美元。我们优先用第一种找零方式，如果没有足够的 $10$ 美元，那么用第二种方式；
- 如果发现 $5$ 美元的数量不够，直接返回 `false`。

遍历结束，说明我们没有遇到无法找零的情况，返回 `true` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为账单数组 $\textit{bills}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Bills are only $5$, $10$, and $20$, and change must come from cash already taken. $n\le 10^5$, so greedy: a $20$ prefers one $10$ plus one $5$, otherwise three $5$s.
>
> Track counts of $5$s and $10$s; a negative $5$ count fails. The full history is unnecessary.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入账单数组 bills，设 five = 0, ten = 0"]) --> A["依次读取当前账单 x"]
    A --> B{"账单面额 x?"}
    B -->|"5"| C["five++"]
    B -->|"10"| D["five--, ten++"]
    B -->|"20"| E["若有 ten 则 ten--, five--，否则 five -= 3"]
    C --> F{"five 小于 0?"}
    D --> F
    E --> F
    F -->|"是"| G(["找零失败，返回 false"])
    F -->|"否"| Z(["全部找零成功，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[860 Lemonade Change.js](./860%20Lemonade%20Change.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lemonade-change/description/
 */

/**
 * @param {number[]} bills
 * @return {boolean}
 */
function lemonadeChange(bills) {
    let [five, ten] = [0, 0];
    for (const x of bills) {
        switch (x) {
            case 5:
                five++;
                break;
            case 10:
                five--;
                ten++;
                break;
            case 20:
                if (ten) {
                    ten--;
                    five--;
                } else {
                    five -= 3;
                }
                break;
        }

        if (five < 0) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[860 Lemonade Change.go](./860%20Lemonade%20Change.go)

```go
// @desc see:https://leetcode.com/problems/lemonade-change/description/

func lemonadeChange(bills []int) bool {
	five, ten := 0, 0
	for _, v := range bills {
		if v == 5 {
			five++
		} else if v == 10 {
			ten++
			five--
		} else {
			if ten > 0 {
				ten--
				five--
			} else {
				five -= 3
			}
		}
		if five < 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[860 Lemonade Change.rs](./860%20Lemonade%20Change.rs)

```rust
// @desc see:https://leetcode.com/problems/lemonade-change/description/

impl Solution {
    pub fn lemonade_change(bills: Vec<i32>) -> bool {
        let (mut five, mut ten) = (0, 0);
        for bill in bills.iter() {
            match bill {
                5 => {
                    five += 1;
                }
                10 => {
                    five -= 1;
                    ten += 1;
                }
                _ => {
                    if ten != 0 {
                        ten -= 1;
                        five -= 1;
                    } else {
                        five -= 3;
                    }
                }
            }

            if five < 0 {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #860](https://leetcode.cn/problems/lemonade-change/description/) · [LeetCode #860](https://leetcode.com/problems/lemonade-change/description/)。

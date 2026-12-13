# [672. 灯泡开关 Ⅱ (Bulb Switcher II)](https://leetcode.cn/problems/bulb-switcher-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`深度优先搜索`、`广度优先搜索`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/bulb-switcher-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bulb-switcher-ii/description/) | 源码：[JavaScript](./672%20Bulb%20Switcher%20II.js) · [Go](./672%20Bulb%20Switcher%20II.go) · [Rust](./672%20Bulb%20Switcher%20II.rs)

## 题目描述

<p>房间中有 <code>n</code>&nbsp;只已经打开的灯泡，编号从 <code>1</code> 到 <code>n</code> 。墙上挂着 <strong>4 个开关</strong> 。</p>

<p>这 4 个开关各自都具有不同的功能，其中：</p>

<ul>
	<li><strong>开关 1 ：</strong>反转当前所有灯的状态（即开变为关，关变为开）</li>
	<li><strong>开关 2 ：</strong>反转编号为偶数的灯的状态（即 <code>0, 2, 4, ...</code>）</li>
	<li><strong>开关 3 ：</strong>反转编号为奇数的灯的状态（即 <code>1, 3, ...</code>）</li>
	<li><strong>开关 4 ：</strong>反转编号为 <code>j = 3k + 1</code> 的灯的状态，其中 <code>k = 0, 1, 2, ...</code>（即 <code>1, 4, 7, 10, ...</code>）</li>
</ul>

<p>你必须 <strong>恰好</strong> 按压开关 <code>presses</code> 次。每次按压，你都需要从 4 个开关中选出一个来执行按压操作。</p>

<p>给你两个整数 <code>n</code> 和 <code>presses</code> ，执行完所有按压之后，返回 <strong>不同可能状态</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1, presses = 1
<strong>输出：</strong>2
<strong>解释：</strong>状态可以是：
- 按压开关 1 ，[关]
- 按压开关 2 ，[开]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, presses = 1
<strong>输出：</strong>3
<strong>解释：</strong>状态可以是：
- 按压开关 1 ，[关, 关]
- 按压开关 2 ，[开, 关]
- 按压开关 3 ，[关, 开]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3, presses = 1
<strong>输出：</strong>4
<strong>解释：</strong>状态可以是：
- 按压开关 1 ，[关, 关, 关]
- 按压开关 2 ，[开, 关, 开]
- 按压开关 3 ，[关, 开, 关]
- 按压开关 4 ，[关, 开, 开]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= presses &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 四个按钮对灯做异或翻转，灯数 $n$ 与次数 $\textit{presses}$ 都不大。同一按钮偶数次等于没按，且 $i$ 与 $i+6$ 状态永远相同。
>
> 只需前 $\min(n,6)$ 盏。枚举 $4$ 个按钮的奇偶掩码，次数不超过 $\textit{presses}$ 且奇偶相同，模拟异或后对灯态去重。

观察灯泡开关随按钮操作的变化规律，我们可以发现，位置 $i$ 与 $i+6$ 的灯泡，开关状态始终保持一致，因此，我们只需要考虑最多前 $n=6$ 个灯泡的开关状态。

另外，对于每个按钮，若操作偶数次，相当于没执行操作；若操作奇数次，相当于操作了 $1$ 次。同时，不同按钮操作的先后顺序，也不影响结果。

题目有 $4$ 个按钮，每个按钮有“操作偶数次”和“操作奇数次”两种状态，因此总共有 $2^4$ 种按钮状态。

二进制枚举按钮的状态 `mask`，若当前状态满足题目 $\textit{presses}$ 的限制，我们可以通过位运算，模拟操作对应按钮，最终得到灯泡的状态 $t$，去重后的 $t$ 的数量就是答案。

时空复杂度均为常数级别。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four buttons XOR-flip bulbs. Even presses cancel, and bulb $i$ always matches $i+6$.
>
> Keep the first $\min(n,6)$ bulbs. Enumerate the $2^4$ parity masks whose popcount is $\le \textit{presses}$ and congruent modulo $2$, XOR the operations, and count distinct states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入灯泡数 n 与按键次数 presses"]) --> A["利用周期 6 性质截断只需考虑前 min(n, 6) 盏灯"]
    A --> B{"枚举 4 个开关按钮的奇偶使用掩码 mask (0..15)?"}
    B -->|"枚举完毕"| Z(["返回去重集合中的不同状态总数"])
    B -->|"是"| C{"掩码总开关数 ≤ presses 且奇偶性相同?"}
    C -->|"是"| D["按规则对前 min(n, 6) 盏灯做异或翻转并加入集合"]
    C -->|"否"| B
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[672 Bulb Switcher II.js](./672%20Bulb%20Switcher%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bulb-switcher-ii/description/
 */

/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
  if (presses === 0) return 1;
  if (n === 1) return presses >= 1 ? 2 : 1;
  if (n === 2) return presses === 1 ? 3 : 4;
  if (presses === 1) return 4;
  if (presses === 2) return 7;
  return 8;
};
```

### Go

> 源码：[672 Bulb Switcher II.go](./672%20Bulb%20Switcher%20II.go)

```go
// @desc see:https://leetcode.com/problems/bulb-switcher-ii/description/

func flipLights(n int, presses int) int {
	if n > 6 {
		n = 6
	}
	ops := []int{0b111111, 0b010101, 0b101010, 0b100100}
	vis := map[int]bool{}
	for mask := 0; mask < 1<<4; mask++ {
		cnt := bits.OnesCount(uint(mask))
		if cnt <= presses && cnt%2 == presses%2 {
			t := 0
			for i, op := range ops {
				if mask>>i&1 == 1 {
					t ^= op
				}
			}
			t &= 1<<6 - 1
			t >>= (6 - n)
			vis[t] = true
		}
	}
	return len(vis)
}
```

### Rust

> 源码：[672 Bulb Switcher II.rs](./672%20Bulb%20Switcher%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/bulb-switcher-ii/description/

impl Solution {
    pub fn flip_lights(n: i32, presses: i32) -> i32 {
        let presses = presses as u8;
        let mask = (1 << n.min(6)) - 1;
        let switch_1 = 0b_0011_1111_u8 & mask;
        let switch_2 = 0b_0010_1010_u8 & mask;
        let switch_3 = 0b_0001_0101_u8 & mask;
        let switch_4 = 0b_0000_1001_u8 & mask;
        let mut buffer = [false; 64];
        let mut result = 0;

        for s1 in 0..=presses.min(1) {
            let state = switch_1 * s1;
            let presses = presses - s1;

            for s2 in 0..=presses.min(1) {
                let state = state ^ (switch_2 * s2);
                let presses = presses - s2;

                for s3 in 0..=presses.min(1) {
                    let state = state ^ (switch_3 * s3);
                    let presses = presses - s3;
                    let state = state ^ (switch_4 * (presses & 1));

                    if let value @ false = &mut buffer[usize::from(state)] {
                        *value = true;

                        result += 1;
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
- 题目来源：[力扣中文 #672](https://leetcode.cn/problems/bulb-switcher-ii/description/) · [LeetCode #672](https://leetcode.com/problems/bulb-switcher-ii/description/)。

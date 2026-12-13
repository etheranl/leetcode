# [134. 加油站 (Gas Station)](https://leetcode.cn/problems/gas-station/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/gas-station/description/) · [LeetCode 英文题面](https://leetcode.com/problems/gas-station/description/) | 源码：[JavaScript](./134%20Gas%20Station.js) · [Go](./134%20Gas%20Station.go) · [Rust](./134%20Gas%20Station.rs)

## 题目描述

<p>在一条环路上有 <code>n</code>&nbsp;个加油站，其中第 <code>i</code>&nbsp;个加油站有汽油&nbsp;<code>gas[i]</code><em>&nbsp;</em>升。</p>

<p>你有一辆油箱容量无限的的汽车，从第<em> </em><code>i</code><em> </em>个加油站开往第<em> </em><code>i+1</code><em>&nbsp;</em>个加油站需要消耗汽油&nbsp;<code>cost[i]</code><em>&nbsp;</em>升。你从其中的一个加油站出发，开始时油箱为空。</p>

<p>给定两个整数数组 <code>gas</code> 和 <code>cost</code> ，如果你可以按顺序绕环路行驶一周，则返回出发时加油站的编号，否则返回 <code>-1</code> 。如果存在解，则 <strong>保证</strong> 它是 <strong>唯一</strong> 的。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> gas = [1,2,3,4,5], cost = [3,4,5,1,2]
<strong>输出:</strong> 3
<strong>解释:
</strong>从 3 号加油站(索引为 3 处)出发，可获得 4 升汽油。此时油箱有 = 0 + 4 = 4 升汽油
开往 4 号加油站，此时油箱有 4 - 1 + 5 = 8 升汽油
开往 0 号加油站，此时油箱有 8 - 2 + 1 = 7 升汽油
开往 1 号加油站，此时油箱有 7 - 3 + 2 = 6 升汽油
开往 2 号加油站，此时油箱有 6 - 4 + 3 = 5 升汽油
开往 3 号加油站，你需要消耗 5 升汽油，正好足够你返回到 3 号加油站。
因此，3 可为起始索引。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> gas = [2,3,4], cost = [3,4,3]
<strong>输出:</strong> -1
<strong>解释:
</strong>你不能从 0 号或 1 号加油站出发，因为没有足够的汽油可以让你行驶到下一个加油站。
我们从 2 号加油站出发，可以获得 4 升汽油。 此时油箱有 = 0 + 4 = 4 升汽油
开往 0 号加油站，此时油箱有 4 - 3 + 2 = 3 升汽油
开往 1 号加油站，此时油箱有 3 - 3 + 3 = 3 升汽油
你无法返回 2 号加油站，因为返程需要消耗 4 升汽油，但是你的油箱只有 3 升汽油。
因此，无论怎样，你都不可能绕环路行驶一周。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == gas.length == cost.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= gas[i], cost[i] &lt;= 10<sup>4</sup></code></li>
	<li>输入保证答案唯一。</li>
</ul>

## 解题思路（中文）

### 方法一：从任意起点开始遍历

> **思考**
>
> 问能否走完一圈以及从哪一站出发。 $n\le 10^5$，从每个起点模拟一圈是 $O(n^2)$。总油量小于总消耗则无解。
>
> 从某站出发油量为负，说明起点必须更靠前才能「补贴」这段亏空。代码从末站起向前扩起点、向后扩终点，亏空时把 $i$ 左移补油，每个站进出一次，最后看剩余是否非负。

我们用 $i$, $j$ 分别标记起点和终点，用 $s$ 表示当前剩余汽油，而 $\textit{cnt}$ 表示当前行驶过的加油站数量。初始时，我们将起点设在最后一个位置，即 $i=n-1$。

开始行驶，移动 $j$。若发现当前剩余汽油小于 $0$，说明当前 $i$ 作为起点不符合要求，我们将起点 $i$ 循环左移，并且更新剩余汽油，直至剩余汽油是非负数。

当行驶过的加油站数量达到 $n$ 时，结束行驶过程。若此时剩余汽油 $s$ 仍然小于 $0$，说明不存在这样的起点，返回 $-1$。否则，返回起点 $i$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 表示加油站的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a starting station that completes the loop, if any. $n\le 10^5$, so simulating from every start is $O(n^2)$. If total gas is less than total cost there is no answer.
>
> A negative tank means the start must move earlier to cover that deficit. The code grows the end forward and the start backward from the last station, shifting $i$ left whenever the tank drops below zero. Each station is used once; a non-negative tank at the end is the start.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入油量 gas 与耗油 cost"]) --> A["初始化 total = 0, tank = 0, start = 0"]
    A --> B{"遍历每个加油站 i"}
    B -->|"遍历结束"| C{"总净油量 total ≥ 0?"}
    C -->|"是"| Z(["返回起点下标 start"])
    C -->|"否"| F(["无解返回 -1"])
    B -->|"继续"| D["累加净油 diff = gas[i] - cost[i] 到 total 与 tank"]
    D --> E{"当前油箱 tank 小于 0?"}
    E -->|"是"| G["油量亏空置 tank = 0 且 start = i + 1"]
    E -->|"否"| B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[134 Gas Station.js](./134%20Gas%20Station.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/gas-station/description/
 */

/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
var canCompleteCircuit = function (gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) {
      tank = 0;
      start = i + 1;
    }
  }
  return total >= 0 ? start : -1;
};
```

### Go

> 源码：[134 Gas Station.go](./134%20Gas%20Station.go)

```go
// @desc see:https://leetcode.com/problems/gas-station/description/

func canCompleteCircuit(gas []int, cost []int) int {
	n := len(gas)
	i, j := n-1, n-1
	cnt, s := 0, 0
	for cnt < n {
		s += gas[j] - cost[j]
		cnt++
		j = (j + 1) % n
		for s < 0 && cnt < n {
			i--
			s += gas[i] - cost[i]
			cnt++
		}
	}
	if s < 0 {
		return -1
	}
	return i
}
```

### Rust

> 源码：[134 Gas Station.rs](./134%20Gas%20Station.rs)

```rust
// @desc see:https://leetcode.com/problems/gas-station/description/

impl Solution {
    pub fn can_complete_circuit(gas: Vec<i32>, cost: Vec<i32>) -> i32 {
        // https://leetcode.com/problems/gas-station/discuss/42572/Proof-of-%22if-total-gas-is-greater-than-total-cost-there-is-a-solution%22.-C%2B%2B.

        let n = gas.len();
        let mut remaining_gas = 0;
        let mut min_remaining_gas = 0;
        let mut min_index = 0;

        for (i, (g, c)) in gas.into_iter().zip(cost).enumerate() {
            remaining_gas += g - c;

            if remaining_gas < min_remaining_gas {
                min_remaining_gas = remaining_gas;
                min_index = i;
            }
        }

        if remaining_gas < 0 {
            -1
        } else {
            ((min_index + 1) % n) as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #134](https://leetcode.cn/problems/gas-station/description/) · [LeetCode #134](https://leetcode.com/problems/gas-station/description/)。

# [818. 赛车 (Race Car)](https://leetcode.cn/problems/race-car/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`、`A* 搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/race-car/description/) · [LeetCode 英文题面](https://leetcode.com/problems/race-car/description/) | 源码：[JavaScript](./818%20Race%20Car.js) · [Go](./818%20Race%20Car.go) · [Rust](./818%20Race%20Car.rs)

## 题目描述

你的赛车可以从位置 <code>0</code> 开始，并且速度为 <code>+1</code> ，在一条无限长的数轴上行驶。赛车也可以向负方向行驶。赛车可以按照由加速指令 <code>'A'</code> 和倒车指令 <code>'R'</code> 组成的指令序列自动行驶。
<ul>
	<li>当收到指令 <code>'A'</code> 时，赛车这样行驶：
	<ul>
		<li><code>position += speed</code></li>
		<li><code>speed *= 2</code></li>
	</ul>
	</li>
	<li>当收到指令 <code>'R'</code> 时，赛车这样行驶：
	<ul>
		<li>如果速度为正数，那么<code>speed = -1</code></li>
		<li>否则 <code>speed = 1</code></li>
	</ul>
	当前所处位置不变。</li>
</ul>

<p>例如，在执行指令 <code>"AAR"</code> 后，赛车位置变化为 <code>0 --&gt; 1 --&gt; 3 --&gt; 3</code> ，速度变化为 <code>1 --&gt; 2 --&gt; 4 --&gt; -1</code> 。</p>

<p>给你一个目标位置 <code>target</code> ，返回能到达目标位置的最短指令序列的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = 3
<strong>输出：</strong>2
<strong>解释：</strong>
最短指令序列是 "AA" 。
位置变化 0 --&gt; 1 --&gt; 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = 6
<strong>输出：</strong>5
<strong>解释：</strong>
最短指令序列是 "AAARA" 。
位置变化 0 --&gt; 1 --&gt; 3 --&gt; 7 --&gt; 7 --&gt; 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 指令序列对应在数轴上加速或掉头，目标位置可达 $10^4$，直接 BFS 状态（位置、速度）偏多。注意到连续 $k$ 次 A 到达 $2^k-1$，任何目标都可由「越过再回头」或「中途回头再加速」拼成。
>
> 令 $dp[i]$ 为到达位置 $i$ 的最少指令。若 $i=2^k-1$ 则恰好 $k$ 次 A；否则比较「冲到 $2^k-1$ 再回头」以及在第 $k-1$ 次加速后提前回头走 $j$ 步再折返的代价，取最小。

设 $dp[i]$ 表示到达位置 $i$ 的最短指令序列的长度。答案为 $dp[\textit{target}]$。

对于任意位置 $i$，都有 $2^{k-1} \leq i \lt 2^k$，并且我们可以有三种方式到达位置 $i$：

- 如果 $i$ 等于 $2^k-1$，那么我们可以直接执行 $k$ 个 `A` 指令到达位置 $i$，此时 $dp[i] = k$；
- 否则，我们可以先执行 $k$ 个 `A` 指令到达位置 $2^k-1$，然后执行 `R` 指令，剩余距离为 $2^k-1-i$，此时 $dp[i] = dp[2^k-1-i] + k + 1$；我们也可以先执行 $k-1$ 个 `A` 指令到达位置 $2^{k-1}-1$，然后执行 `R` 指令，接着执行 $j$（其中 $0 \le j \lt k$） 个 `A`，再执行 `R`，剩余距离为 $i - 2^{k-1} + 2^j$，此时 $dp[i] = dp[i - 2^{k-1} + 2^j] + k - 1 + j + 2$。求出 $dp[i]$ 的最小值即可。

时间复杂度 $O(n \log n)$。其中 $n$ 为 $\textit{target}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Instructions accelerate or reverse on the number line. $\textit{target}\le 10^4$ makes a raw BFS on (position, speed) bulky. $k$ consecutive A's reach $2^k-1$, and every target is a combination of overshooting then reversing, or reversing earlier and accelerating again.
>
> $dp[i]$ is the fewest instructions to reach $i$. If $i=2^k-1$ this is exactly $k$ A's; otherwise we take the min of “go to $2^k-1$ and reverse” and of reversing after $k-1$ A's, driving $j$ steps, then turning back.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标位置 target"]) --> A["置 dp[0] = 0，按 i = 1..target 递推"]
    A --> B["求最小整数 k 使 2^k - 1 ≥ i"]
    B --> C{"2^k - 1 恰好等于 i?"}
    C -->|"是"| D["直接连按 k 次 A：dp[i] = k"]
    C -->|"否"| E["策略一：冲至 2^k-1 掉头，代价 k+1+dp[2^k-1-i]"]
    E --> F["策略二：走 k-1 步掉头走 j 步再折返，取最小"]
    D --> G{"已算到 target?"}
    F --> G
    G -->|"否"| A
    G -->|"是"| Z(["返回 dp[target]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[818 Race Car.js](./818%20Race%20Car.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/race-car/description/
 */

/**
 * @param {number} target
 * @return {number}
 */
var racecar = function(target) {
  const dp = new Array(target + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= target; i++) {
    const k = Math.ceil(Math.log2(i + 1));

    if ((1 << k) - 1 === i) {
      dp[i] = k;
      continue;
    }

    dp[i] = k + 1 + dp[(1 << k) - 1 - i];

    for (let j = 0; j < k - 1; j++) {
      dp[i] = Math.min(
        dp[i],
        (k - 1) + 1 + j + 1 + dp[i - ((1 << (k - 1)) - 1) + (1 << j) - 1]
      );
    }
  }

  return dp[target];
};
```

### Go

> 源码：[818 Race Car.go](./818%20Race%20Car.go)

```go
// @desc see:https://leetcode.com/problems/race-car/description/

func racecar(target int) int {
	dp := make([]int, target+1)
	for i := 1; i <= target; i++ {
		k := bits.Len(uint(i))
		if i == (1<<k)-1 {
			dp[i] = k
			continue
		}
		dp[i] = dp[(1<<k)-1-i] + k + 1
		for j := 0; j < k; j++ {
			dp[i] = min(dp[i], dp[i-(1<<(k-1))+(1<<j)]+k-1+j+2)
		}
	}
	return dp[target]
}
```

### Rust

> 源码：[818 Race Car.rs](./818%20Race%20Car.rs)

```rust
// @desc see:https://leetcode.com/problems/race-car/description/

use std::cmp::Ordering;
use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn racecar(target: i32) -> i32 {
        let mut steps = 1;
        let mut visited = HashSet::new();
        let mut queue = VecDeque::from([(target, -1)]);

        loop {
            for _ in 0..queue.len() {
                let (position, speed) = queue.pop_front().unwrap();

                for (next_position, next_speed) in [
                    (position + speed, speed * 2),
                    (position, if speed > 0 { -1 } else { 1 }),
                ] {
                    let (next_position, next_speed) = match next_position.cmp(&0) {
                        Ordering::Less => (-next_position, -next_speed),
                        Ordering::Equal => return steps,
                        Ordering::Greater => (next_position, next_speed),
                    };

                    if visited.insert((next_position, next_speed)) {
                        queue.push_back((next_position, next_speed));
                    }
                }
            }

            steps += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #818](https://leetcode.cn/problems/race-car/description/) · [LeetCode #818](https://leetcode.com/problems/race-car/description/)。

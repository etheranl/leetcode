# [4116. 下雨天安排伞 (Assign Umbrella on Rainy Days)](https://leetcode.cn/problems/assign-umbrella-on-rainy-days/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/assign-umbrella-on-rainy-days/description/) · [LeetCode 英文题面](https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/) | 源码：[JavaScript](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.js) · [Go](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.go) · [Rust](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的 <strong>二进制数组</strong> <code>rain</code>，其中 <code>rain[i] == 1</code> 表示第 <code>i</code> 天下雨，<code>rain[i] == 0</code> 表示第 <code>i</code> 天不下雨。</p>

<p>Alice 和 Bob 在这 <code>n</code> 天里共用 <strong>一把伞</strong>。在每一天 <code>i</code>：</p>

<ul>
	<li>对于 <code>0 &lt;= i &lt; n - 1</code>，如果 <code>rain[i] == rain[i + 1] == 1</code>，则 Alice 在第 <code>i</code> 天需要伞。</li>
	<li>如果 <code>rain[i] == 1</code>，则 Bob 需要伞。</li>
	<li>他们之中 <strong>至多一人</strong> 可以得到伞。</li>
	<li>如果只有一个人需要伞，则由这个人得到伞。</li>
	<li>如果 <strong>两人</strong> 都需要伞，则伞归目前为止得到伞次数 <strong>较少</strong> 的人。如果次数 <strong>相同</strong>，则伞归 Alice。</li>
	<li>如果两人都不需要伞，则没有人得到伞。</li>
</ul>

<p>一个人的计数只有在其得到伞的那一天才会 <strong>增加</strong>。初始时，两人的计数均为 0。</p>

<p>返回一个长度为 <code>n</code> 的字符串数组 <code>answer</code>，其中 <code>answer[i]</code> 为 <code>"Alice"</code>、<code>"Bob"</code> 或 <code>"None"</code>，表示第 <code>i</code> 天得到伞的人。</p>
<strong>二进制数组</strong> 是只包含 0 和 1 的数组。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">rain = [1,1,0,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">["Alice","Bob","None","Alice","Bob"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 0 天：<code>rain[0] == 1</code> 且 <code>rain[1] == 1</code>，所以两人都需要伞。计数相同，所以 Alice 得到伞。</li>
	<li>第 1 天：<code>rain[1] == 1</code>，所以 Bob 需要伞，但 <code>rain[2] == 0</code>，所以 Alice 不需要伞。因此 Bob 得到伞。</li>
	<li>第 2 天：没有下雨，所以没有人得到伞。</li>
	<li>第 3 天：<code>rain[3] == 1</code> 且 <code>rain[4] == 1</code>，所以两人都需要伞。计数均为 1，相同，所以 Alice 得到伞。</li>
	<li>第 4 天：最后一天，所以只有 Bob 需要伞，由他得到伞。</li>
	<li>因此，<code>answer = ["Alice", "Bob", "None", "Alice", "Bob"]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">rain = [0,1,0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">["None","Bob","None","Bob"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从未出现连续两天下雨的情况，所以 Alice 从不需要伞。</li>
	<li>Bob 在第 1 天和第 3 天得到伞，第 0 天和第 2 天没有人得到伞。</li>
	<li>因此，<code>answer = ["None", "Bob", "None", "Bob"]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == rain.length &lt;= 100</code></li>
	<li><code>rain[i]</code> 为 0 或 1。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n$ 不超过 $100$，按天决定伞给谁即可。次数只在真正拿到伞时增加，两人同时需要时要比此前的次数，所以必须从左往右扫描。
>
> Alice 需要伞，当且仅当当天和后一天都下雨。当天已经下雨，Bob 也一定需要，Alice 不会单独需要。
>
> 因此只维护已经拿到伞的次数 $a$ 和 $b$。先用当前次数判断归属，再给拿到伞的人加一，后一天是否下雨决定 Alice 会不会进入这次比较。

我们用 $a$ 和 $b$ 分别记录 Alice 与 Bob 已经拿到伞的次数，初始都为 $0$，并从左到右扫描 $\textit{rain}$。

第 $i$ 天若 $\textit{rain}[i]=0$，没有人需要伞，答案为 $\text{None}$。若 $\textit{rain}[i]=1$，Bob 需要伞。当 $i<n-1$ 且 $\textit{rain}[i+1]=1$ 时 Alice 也需要伞；若此时 $a\le b$，伞给 Alice， $a$ 加一，否则伞给 Bob， $b$ 加一。后一天不下雨，或当天已是最后一天时，只有 Bob 需要伞，同样记给 Bob。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n$ is at most $100$, so the owner of the umbrella can be decided day by day. A count increases only when that person actually receives the umbrella, and a tie is broken by the counts so far, so the days must be scanned from left to right.
>
> Alice needs the umbrella exactly when the current day and the next day both rain. The current day is already rainy, so Bob needs it too, and Alice never needs it by herself.
>
> The counters $a$ and $b$ are enough. The decision uses the counts before either one increases, and whether the next day rains decides if Alice enters that comparison.

Let $a$ and $b$ be the number of times Alice and Bob have already received the umbrella. Both start at $0$. Scan $\textit{rain}$ from left to right.

On day $i$, $\textit{rain}[i]=0$ means nobody needs the umbrella, and the answer is $\text{None}$. If $\textit{rain}[i]=1$, Bob needs it. Alice also needs it when $i<n-1$ and $\textit{rain}[i+1]=1$. Then Alice receives it when $a\le b$, and $a$ increases by one; otherwise Bob receives it, and $b$ increases by one. If the next day is dry, or day $i$ is the last day, only Bob needs the umbrella, so that same branch records Bob.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入天气数组 rain"]) --> A["初始化拿伞次数 a = 0、b = 0 与结果数组 ans"]
    A --> B["逐天遍历 i = 0 到 n - 1"]
    B --> C{"rain[i] == 0?"}
    C -->|"是"| D["分配 None"]
    C -->|"否"| E{"a ≤ b 且明日也下雨?"}
    E -->|"是"| F["分配 Alice 且 a 加 1"]
    E -->|"否"| G["分配 Bob 且 b 加 1"]
    D --> B
    F --> B
    G --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4116 Assign Umbrella on Rainy Days.js](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/
 */

/**
 * @param {number[]} rain
 * @return {string[]}
 */
function assignUmbrella(rain) {
    const n = rain.length;
    let a = 0, b = 0;
    const ans = new Array(n);
    for(let i = 0; i < n; i++){
        const x = rain[i];
        if (x === 0) {
            ans[i] = 'None';
        } else if (a <= b && i < n - 1 && rain[i + 1] === 1) {
            ans[i] = 'Alice';
            a++;
        } else {
            ans[i] = 'Bob';
            b++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4116 Assign Umbrella on Rainy Days.go](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.go)

```go
// @desc see:https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/

func assignUmbrella(rain []int) []string {
	n := len(rain)
	a, b := 0, 0
	ans := make([]string, n)
	for i, x := range rain {
		if x == 0 {
			ans[i] = "None"
		} else if a <= b && i < n-1 && rain[i+1] == 1 {
			ans[i] = "Alice"
			a++
		} else {
			ans[i] = "Bob"
			b++
		}
	}
	return ans
}
```

### Rust

> 源码：[4116 Assign Umbrella on Rainy Days.rs](./4116%20Assign%20Umbrella%20on%20Rainy%20Days.rs)

```rust
// @desc see:https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/

impl Solution {
    pub fn assign_umbrella(rain: Vec<i32>) -> Vec<String> {
        let mut diff = 0;

        rain.iter()
            .enumerate()
            .map(|(i, &x)| {
                String::from(if x != 0 {
                    if rain.get(i + 1).is_some_and(|&x| x != 0) && diff <= 0 {
                        diff += 1;

                        "Alice"
                    } else {
                        diff -= 1;

                        "Bob"
                    }
                } else {
                    "None"
                })
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4116](https://leetcode.cn/problems/assign-umbrella-on-rainy-days/description/) · [LeetCode #4116](https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/)。

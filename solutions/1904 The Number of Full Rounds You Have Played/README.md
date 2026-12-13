# [1904. 你完成的完整对局数 (The Number of Full Rounds You Have Played)](https://leetcode.cn/problems/the-number-of-full-rounds-you-have-played/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-full-rounds-you-have-played/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/) | 源码：[JavaScript](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.js) · [Go](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.go) · [Rust](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.rs)

## 题目描述

<p>一款新的在线电子游戏在近期发布，在该电子游戏中，以 <strong>刻钟</strong> 为周期规划若干时长为 <strong>15 分钟</strong> 的游戏对局。这意味着，在 <code>HH:00</code>、<code>HH:15</code>、<code>HH:30</code> 和 <code>HH:45</code> ，将会开始一个新的对局，其中 <code>HH</code> 用一个从 <code>00</code> 到 <code>23</code> 的整数表示。游戏中使用 <strong>24 小时制的时钟</strong> ，所以一天中最早的时间是 <code>00:00</code> ，最晚的时间是 <code>23:59</code> 。</p>

<p>给你两个字符串 <code>startTime</code> 和 <code>finishTime</code> ，均符合 <code>"HH:MM"</code> 格式，分别表示你 <strong>进入</strong> 和 <strong>退出</strong> 游戏的确切时间，请计算在整个游戏会话期间，你完成的 <strong>完整对局的对局数</strong> 。</p>

<ul>
	<li>例如，如果 <code>startTime = "05:20"</code> 且 <code>finishTime = "05:59"</code> ，这意味着你仅仅完成从 <code>05:30</code> 到 <code>05:45</code> 这一个完整对局。而你没有完成从 <code>05:15</code> 到 <code>05:30</code> 的完整对局，因为你是在对局开始后进入的游戏；同时，你也没有完成从 <code>05:45</code> 到 <code>06:00</code> 的完整对局，因为你是在对局结束前退出的游戏。</li>
</ul>

<p>如果 <code>finishTime</code> <strong>早于</strong> <code>startTime</code> ，这表示你玩了个通宵（也就是从 <code>startTime</code> 到午夜，再从午夜到 <code>finishTime</code>）。</p>

<p>假设你是从 <code>startTime</code> 进入游戏，并在 <code>finishTime</code> 退出游戏，请计算并返回你完成的 <strong>完整对局的对局数</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>startTime = "12:01", finishTime = "12:44"
<strong>输出：</strong>1
<strong>解释：</strong>你完成了从 12:15 到 12:30 的一个完整对局。
你没有完成从 12:00 到 12:15 的完整对局，因为你是在对局开始后的 12:01 进入的游戏。
你没有完成从 12:30 到 12:45 的完整对局，因为你是在对局结束前的 12:44 退出的游戏。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>startTime = "20:00", finishTime = "06:00"
<strong>输出：</strong>40
<strong>解释：</strong>你完成了从 20:00 到 00:00 的 16 个完整的对局，以及从 00:00 到 06:00 的 24 个完整的对局。
16 + 24 = 40
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>startTime = "00:00", finishTime = "23:59"
<strong>输出：</strong>95
<strong>解释：</strong>除最后一个小时你只完成了 3 个完整对局外，其余每个小时均完成了 4 场完整对局。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>startTime</code> 和 <code>finishTime</code> 的格式为 <code>HH:MM</code></li>
	<li><code>00 <= HH <= 23</code></li>
	<li><code>00 <= MM <= 59</code></li>
	<li><code>startTime</code> 和 <code>finishTime</code> 不相等</li>
</ul>

## 解题思路（中文）

### 方法一：转换为分钟数

> **思考**
>
> 完整回合对齐到 $15$ 分钟整点，直接按字符串比较跨日区间容易出错。将时刻化为当天分钟数后，区间长度至多再加 $1440$。
>
> 登录时刻须向上取整到下一回合起点，登出时刻须向下取整到上一回合终点，二者之差除以 $15$ 即为完整回合数。
>
> 实现上对起点加 $14$ 再整除 $15$，对终点直接整除 $15$，并与 $0$ 取最大，避免登出早于第一个完整回合时得到负数。

我们可以将输入的字符串转换为分钟数 $a$ 和 $b$，如果 $a > b$，则说明跨越了午夜，需要将 $b$ 加上一天的分钟数 $1440$。

然后我们将 $a$ 向上取整到 $15$ 的倍数，将 $b$ 向下取整到 $15$ 的倍数，最后返回 $b$ 与 $a$ 的差值即可，注意要取 $0$ 和 $b - a$ 中的较大值。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Convert to Minutes

> **Thinking**
>
> Full rounds snap to $15$-minute marks, and a logout before login wraps past midnight. Converting both clocks to minutes, then adding $1440$ when needed, avoids string-level date logic.
>
> The start must be rounded up to the next round boundary and the end rounded down to the previous one; their difference in units of $15$ is the count.
>
> Adding $14$ before dividing the start by $15$, dividing the end directly, and clamping at zero handles a session that contains no complete round.

We can convert the input strings to minutes $a$ and $b$. If $a > b$, it means that it crosses midnight, so we need to add one day's minutes $1440$ to $b$.

Then we round $a$ up to the nearest multiple of $15$, and round $b$ down to the nearest multiple of $15$. Finally, we return the difference between $b$ and $a$. Note that we should take the larger value between $0$ and $b - a$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 loginTime 与 logoutTime"]) --> A["分别转换为当天分钟数 a 与 b"]
    A --> B{"a 大于 b (跨越午夜)?"}
    B -->|"是"| C["结束时间延后一天: b += 1440"]
    B -->|"否"| D["保持 b 不变"]
    C --> E["起点向上取整 ⌊(a+14)/15⌋，终点向下取整 ⌊b/15⌋"]
    D --> E
    E --> Z(["返回 max(0, 终点刻度 - 起点刻度)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1904 The Number of Full Rounds You Have Played.js](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/
 */

/**
 * @param {string} loginTime
 * @param {string} logoutTime
 * @return {number}
 */
function numberOfRounds(startTime, finishTime) {
    const f = (s)=>{
        const [h, m] = s.split(':').map(Number);
        return h * 60 + m;
    };
    let [a, b] = [
        f(startTime),
        f(finishTime)
    ];
    if (a > b) {
        b += 1440;
    }
    return Math.max(0, Math.floor(b / 15) - Math.ceil(a / 15));
}
```

### Go

> 源码：[1904 The Number of Full Rounds You Have Played.go](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/

func numberOfRounds(loginTime string, logoutTime string) int {
	f := func(s string) int {
		var h, m int
		fmt.Sscanf(s, "%d:%d", &h, &m)
		return h*60 + m
	}
	a, b := f(loginTime), f(logoutTime)
	if a > b {
		b += 1440
	}
	return max(0, b/15-(a+14)/15)
}
```

### Rust

> 源码：[1904 The Number of Full Rounds You Have Played.rs](./1904%20The%20Number%20of%20Full%20Rounds%20You%20Have%20Played.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/

impl Solution {
    fn parse_time(time: &str) -> u16 {
        let [h0, h1, _, m0, m1] = time.as_bytes().try_into().ok().unwrap();

        u16::from(h0) * 600 + u16::from(h1) * 60 + u16::from(m0) * 10 + u16::from(m1)
            - u16::from(b'0') * (600 + 60 + 10 + 1)
    }

    pub fn number_of_rounds(login_time: String, logout_time: String) -> i32 {
        let login_time = Self::parse_time(&login_time);
        let mut logout_time = Self::parse_time(&logout_time);

        if logout_time < login_time {
            logout_time += 1440;
        }

        i32::from((logout_time / 15).saturating_sub(login_time.div_ceil(15)))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1904](https://leetcode.cn/problems/the-number-of-full-rounds-you-have-played/description/) · [LeetCode #1904](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/)。

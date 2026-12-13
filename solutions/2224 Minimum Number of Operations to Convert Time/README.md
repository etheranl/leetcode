# [2224. 转化时间需要的最少操作数 (Minimum Number of Operations to Convert Time)](https://leetcode.cn/problems/minimum-number-of-operations-to-convert-time/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-convert-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/) | 源码：[JavaScript](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.js) · [Go](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.go) · [Rust](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.rs)

## 题目描述

<p>给你两个字符串 <code>current</code> 和 <code>correct</code> ，表示两个 <strong>24 小时制时间</strong> 。</p>

<p><strong>24 小时制时间</strong> 按 <code>"HH:MM"</code> 进行格式化，其中 <code>HH</code> 在 <code>00</code> 和 <code>23</code> 之间，而 <code>MM</code> 在 <code>00</code> 和 <code>59</code> 之间。最早的 24 小时制时间为 <code>00:00</code> ，最晚的是 <code>23:59</code> 。</p>

<p>在一步操作中，你可以将 <code>current</code> 这个时间增加 <code>1</code>、<code>5</code>、<code>15</code> 或 <code>60</code> 分钟。你可以执行这一操作 <strong>任意</strong> 次数。</p>

<p>返回将&nbsp;<code>current</code><em> </em>转化为<em> </em><code>correct</code> 需要的 <strong>最少操作数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>current = "02:30", correct = "04:35"
<strong>输出：</strong>3
<strong>解释：
</strong>可以按下述 3 步操作将 current 转换为 correct ：
- 为 current 加 60 分钟，current 变为 "03:30" 。
- 为 current 加 60 分钟，current 变为 "04:30" 。 
- 为 current 加 5 分钟，current 变为 "04:35" 。
可以证明，无法用少于 3 步操作将 current 转化为 correct 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>current = "11:00", correct = "11:01"
<strong>输出：</strong>1
<strong>解释：</strong>只需要为 current 加一分钟，所以最小操作数是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>current</code> 和 <code>correct</code> 都符合 <code>"HH:MM"</code> 格式</li>
	<li><code>current &lt;= correct</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次可把当前时间增加 $1$、 $5$、 $15$ 或 $60$ 分钟，从 $\textit{current}$ 加到 $\textit{correct}$，次数尽量少。时间差至多不到一天，完全背包式搜索可以，但四种面额能凑出任意正整数，且大面额总是不亏。
>
> 先把两个时刻换成从零点起的分钟数，得到正差值 $d$。再按 $60$、 $15$、 $5$、 $1$ 依次取尽可能多的步，余数交给更小面额。这与用最少硬币找零在面额整除链上的贪心相同。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may add $1$, $5$, $15$, or $60$ minutes, and want the fewest additions from $\textit{current}$ to $\textit{correct}$. The gap is less than a day, so a knapsack search would work, but the denominations form a canonical chain: using a larger coin is never worse.
>
> Convert both clocks to minutes past midnight and let $d$ be the positive difference. Take as many $60$s, then $15$s, then $5$s, then $1$s as possible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入时刻 current 与 correct"]) --> A["将两时刻转为零点起分钟数并求差 diff"]
    A --> B["按 [60, 15, 5, 1] 顺序枚举步长 d"]
    B --> C["操作数 ans 累加 ⌊diff / d⌋"]
    C --> D["更新余数 diff = diff mod d"]
    D --> B
    B -->|"步长枚举结束"| Z(["返回最少操作数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2224 Minimum Number of Operations to Convert Time.js](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/
 */

/**
 * @param {string} current
 * @param {string} correct
 * @return {number}
 */
var convertTime = function(current, correct) {
  const toMinutes = time => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  let diff = toMinutes(correct) - toMinutes(current);
  const increments = [60, 15, 5, 1];
  let result = 0;

  for (const increment of increments) {
    result += Math.floor(diff / increment);
    diff %= increment;
  }

  return result;
};
```

### Go

> 源码：[2224 Minimum Number of Operations to Convert Time.go](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/

func convertTime(current string, correct string) int {
	parse := func(s string) int {
		h := int(s[0]-'0')*10 + int(s[1]-'0')
		m := int(s[3]-'0')*10 + int(s[4]-'0')
		return h*60 + m
	}
	a, b := parse(current), parse(correct)
	ans, d := 0, b-a
	for _, i := range []int{60, 15, 5, 1} {
		ans += d / i
		d %= i
	}
	return ans
}
```

### Rust

> 源码：[2224 Minimum Number of Operations to Convert Time.rs](./2224%20Minimum%20Number%20of%20Operations%20to%20Convert%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/

impl Solution {
    fn parse_time(s: &str) -> u16 {
        let [h0, h1, _, m0, m1] = s.as_bytes().try_into().ok().unwrap();

        u16::from(h0) * 600 + u16::from(h1) * 60 + u16::from(m0) * 10 + u16::from(m1)
    }

    pub fn convert_time(current: String, correct: String) -> i32 {
        let current = Self::parse_time(&current);
        let correct = Self::parse_time(&correct);
        let mut diff = correct - current;
        let mut result = diff / 60;

        diff %= 60;

        result += diff / 15;
        diff %= 15;

        result += diff / 5;
        diff %= 5;

        result += diff;

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2224](https://leetcode.cn/problems/minimum-number-of-operations-to-convert-time/description/) · [LeetCode #2224](https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/)。

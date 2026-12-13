# [2437. 有效时间的数目 (Number of Valid Clock Times)](https://leetcode.cn/problems/number-of-valid-clock-times/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-valid-clock-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-valid-clock-times/description/) | 源码：[JavaScript](./2437%20Number%20of%20Valid%20Clock%20Times.js) · [Go](./2437%20Number%20of%20Valid%20Clock%20Times.go) · [Rust](./2437%20Number%20of%20Valid%20Clock%20Times.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>5</code>&nbsp;的字符串&nbsp;<code>time</code>&nbsp;，表示一个电子时钟当前的时间，格式为&nbsp;<code>"hh:mm"</code>&nbsp;。<strong>最早</strong>&nbsp;可能的时间是&nbsp;<code>"00:00"</code>&nbsp;，<strong>最晚</strong>&nbsp;可能的时间是&nbsp;<code>"23:59"</code>&nbsp;。</p>

<p>在字符串&nbsp;<code>time</code>&nbsp;中，被字符&nbsp;<code>?</code>&nbsp;替换掉的数位是 <strong>未知的</strong>&nbsp;，被替换的数字可能是&nbsp;<code>0</code>&nbsp;到&nbsp;<code>9</code>&nbsp;中的任何一个。</p>

<p>请你返回一个整数<em>&nbsp;</em><code>answer</code>&nbsp;，将每一个 <code>?</code>&nbsp;都用<em>&nbsp;</em><code>0</code>&nbsp;到<em>&nbsp;</em><code>9</code>&nbsp;中一个数字替换后，可以得到的有效时间的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>time = "?5:00"
<b>输出：</b>2
<b>解释：</b>我们可以将 ? 替换成 0 或 1 ，得到 "05:00" 或者 "15:00" 。注意我们不能替换成 2 ，因为时间 "25:00" 是无效时间。所以我们有两个选择。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>time = "0?:0?"
<b>输出：</b>100
<b>解释：</b>两个 ? 都可以被 0 到 9 之间的任意数字替换，所以我们总共有 100 种选择。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>time = "??:??"
<b>输出：</b>1440
<b>解释：</b>小时总共有 24 种选择，分钟总共有 60 种选择。所以总共有 24 * 60 = 1440 种选择。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>time</code>&nbsp;是一个长度为 <code>5</code>&nbsp;的有效字符串，格式为&nbsp;<code>"hh:mm"</code>&nbsp;。</li>
	<li><code>"00" &lt;= hh &lt;= "23"</code></li>
	<li><code>"00" &lt;= mm &lt;= "59"</code></li>
	<li>字符串中有的数位是&nbsp;<code>'?'</code>&nbsp;，需要用&nbsp;<code>0</code>&nbsp;到&nbsp;<code>9</code>&nbsp;之间的数字替换。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 合法时钟只有 $24\times 60$ 种，通配符至多四位。枚举全部时刻，按位与模板比较（模板为 `?` 则视为匹配）即可。

我们可以直接枚举从 $00:00$ 到 $23:59$ 的所有时间，然后判断每个时间是否有效，是则答案加一。

枚举结束后将答案返回即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> There are only $24\times 60$ valid clocks and at most four wildcards. Enumerate every time and match it against the pattern, treating `?` as free.

We can directly enumerate all times from $00:00$ to $23:59$, then judge whether each time is valid, if so, increment the answer.

After the enumeration ends, return the answer.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 5 位时间模板字符串 time"]) --> A["初始化合法计数 ans = 0"]
    A --> B["双层循环枚举小时 h ∈ [0, 23] 与分钟 m ∈ [0, 59]"]
    B --> C["格式化为 HH:MM 并逐位对比模板 time"]
    C --> D{"每位均满足 time[i] == ? 或字符相等?"}
    D -->|"是"| E["时间有效，ans 加 1"]
    D -->|"否"| F["跳过无效时间"]
    E --> Z(["枚举完 1440 个时刻，返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2437 Number of Valid Clock Times.js](./2437%20Number%20of%20Valid%20Clock%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-valid-clock-times/description/
 */

/**
 * @param {string} time
 * @return {number}
 */
function countTime(time) {
    let ans = 0;
    for(let h = 0; h < 24; ++h){
        for(let m = 0; m < 60; ++m){
            const s = `${h}`.padStart(2, '0') + ':' + `${m}`.padStart(2, '0');
            let ok = 1;
            for(let i = 0; i < 5; ++i){
                if (s[i] !== time[i] && time[i] !== '?') {
                    ok = 0;
                    break;
                }
            }
            ans += ok;
        }
    }
    return ans;
}
```

### Go

> 源码：[2437 Number of Valid Clock Times.go](./2437%20Number%20of%20Valid%20Clock%20Times.go)

```go
// @desc see:https://leetcode.com/problems/number-of-valid-clock-times/description/

func countTime(time string) int {
	ans := 0
	for h := 0; h < 24; h++ {
		for m := 0; m < 60; m++ {
			s := fmt.Sprintf("%02d:%02d", h, m)
			ok := 1
			for i := 0; i < 5; i++ {
				if s[i] != time[i] && time[i] != '?' {
					ok = 0
					break
				}
			}
			ans += ok
		}
	}
	return ans
}
```

### Rust

> 源码：[2437 Number of Valid Clock Times.rs](./2437%20Number%20of%20Valid%20Clock%20Times.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-valid-clock-times/description/

impl Solution {
    pub fn count_time(time: String) -> i32 {
        let mut ans = 0;

        for i in 0..24 {
            for j in 0..60 {
                let mut ok = true;
                let t = format!("{:02}:{:02}", i, j);

                for (k, ch) in time.chars().enumerate() {
                    if ch != '?' && ch != t.chars().nth(k).unwrap() {
                        ok = false;
                    }
                }

                if ok {
                    ans += 1;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2437](https://leetcode.cn/problems/number-of-valid-clock-times/description/) · [LeetCode #2437](https://leetcode.com/problems/number-of-valid-clock-times/description/)。

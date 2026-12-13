# [681. 最近时刻 (Next Closest Time) 🔒](https://leetcode.cn/problems/next-closest-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/next-closest-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-closest-time/description/) | 源码：[JavaScript](./681%20Next%20Closest%20Time.js) · [Go](./681%20Next%20Closest%20Time.go) · [Rust](./681%20Next%20Closest%20Time.rs)

## 题目描述

<p>给定一个形如<meta charset="UTF-8" />&nbsp;<code>"HH:MM"</code> 表示的时刻<meta charset="UTF-8" />&nbsp;<code>time</code>&nbsp;，利用当前出现过的数字构造下一个距离当前时间最近的时刻。每个出现数字都可以被无限次使用。</p>

<p>你可以认为给定的字符串一定是合法的。例如，<meta charset="UTF-8" />&nbsp;<code>"01:34"</code> 和 <meta charset="UTF-8" />&nbsp;<code>"12:09"</code> 是合法的，<code>“1:34”</code> 和 <code>“12:9”</code> 是不合法的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> "19:34"
<strong>输出:</strong> "19:39"
<strong>解释:</strong> 利用数字 <strong>1, 9, 3, 4</strong> 构造出来的最近时刻是 <strong>19:39</strong>，是 5 分钟之后。
结果不是 <strong>19:33</strong> 因为这个时刻是 23 小时 59 分钟之后。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> "23:59"
<strong>输出:</strong> "22:22"
<strong>解释:</strong> 利用数字 <strong>2, 3, 5, 9</strong> 构造出来的最近时刻是 <strong>22:22</strong>。 
答案一定是第二天的某一时刻，所以选择可构造的最小时刻。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>time.length == 5</code></li>
	<li><code>time</code>&nbsp;为有效时间，格式为&nbsp;<code>"HH:MM"</code>.</li>
	<li><code>0 &lt;= HH &lt; 24</code></li>
	<li><code>0 &lt;= MM &lt; 60</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 用当前时刻出现过的数字组成下一个最近合法时间，可跨天。四个数字全排列只有 $4^4$ 种，可全部生成。
>
> DFS 填四位并校验时分合法，换成分钟后取严格大于当前时刻的最小者；若没有，则用最小数字组成的时刻，表示次日最早。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reuse the digits of the current time to form the next valid clock, wrapping past midnight. There are only $4^4$ candidates.
>
> DFS four digits, accept valid hours and minutes, and keep the smallest time strictly after now. If none exists, repeat the smallest digit for the next day.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入当前时刻字符串 time"]) --> A["提取出现的数字集合并换算当前总分钟 cur"]
    A --> B{"枚举这批数字组成的全部 4 位时刻组合?"}
    B -->|"枚举完成"| E{"存在大于 cur 的合法时刻?"}
    B -->|"取一组"| C{"满足时 小于 24 且分 小于 60?"}
    C -->|"否"| B
    C -->|"是"| D["换算总分钟 t，记录大于 cur 的最小 t 与全局最小 tMin"]
    D --> B
    E -->|"是"| F(["格式化输出该最近未来时刻"])
    E -->|"否"| G(["格式化输出跨天最早时刻 tMin"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[681 Next Closest Time.js](./681%20Next%20Closest%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-closest-time/description/
 */

/**
 * @param {string} time
 * @return {string}
 */
var nextClosestTime = function(time) {
  const digits = new Set(time.replace(':', ''));
  const sortedDigits = [...digits].sort();

  return generateNextTime(time);

  function isValidTime(h, m) {
    return h < 24 && m < 60;
  }

  function generateNextTime(timeStr) {
    const [hours, minutes] = timeStr.split(':');

    for (let i = 3; i >= 0; i--) {
      const pos = i < 2 ? i : i + 1;
      const currentDigit = timeStr[pos];

      for (const digit of sortedDigits) {
        if (digit > currentDigit) {
          const newTime = timeStr.substring(0, pos) + digit + timeStr.substring(pos + 1);
          const [h, m] = newTime.split(':').map(Number);
          if (isValidTime(h, m)) {
            return newTime;
          }
        }
      }

      const newTime = timeStr.substring(0, pos) + sortedDigits[0] + timeStr.substring(pos + 1);
      timeStr = newTime;
    }

    return sortedDigits[0].repeat(2) + ':' + sortedDigits[0].repeat(2);
  }
};
```

### Go

> 源码：[681 Next Closest Time.go](./681%20Next%20Closest%20Time.go)

```go
// @desc see:https://leetcode.com/problems/next-closest-time/description/

import "sort"

func nextClosestTime(time string) string {
	seen := make(map[byte]bool)
	var sortedDigits []byte
	for i := 0; i < len(time); i++ {
		if time[i] == ':' {
			continue
		}
		if !seen[time[i]] {
			seen[time[i]] = true
			sortedDigits = append(sortedDigits, time[i])
		}
	}
	sort.Slice(sortedDigits, func(i, j int) bool {
		return sortedDigits[i] < sortedDigits[j]
	})

	buf := []byte(time)
	for i := 3; i >= 0; i-- {
		pos := i
		if i >= 2 {
			pos = i + 1
		}
		curDigit := buf[pos]
		for _, digit := range sortedDigits {
			if digit > curDigit {
				cand := append([]byte(nil), buf...)
				cand[pos] = digit
				h := int(cand[0]-'0')*10 + int(cand[1]-'0')
				m := int(cand[3]-'0')*10 + int(cand[4]-'0')
				if h < 24 && m < 60 {
					return string(cand)
				}
			}
		}
		buf[pos] = sortedDigits[0]
	}

	d := sortedDigits[0]
	return string([]byte{d, d, ':', d, d})
}
```

### Rust

> 源码：[681 Next Closest Time.rs](./681%20Next%20Closest%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/next-closest-time/description/

impl Solution {
    pub fn next_closest_time(time: String) -> String {
        let h = time[..2].parse::<usize>().unwrap();
        let m = time[3..].parse::<usize>().unwrap();
        let a = h / 10;
        let b = h % 10;
        let c = m / 10;
        let d = m % 10;
        let set = 1 << a | 1 << b | 1 << c | 1 << d;
        let mut found = false;
        for _ in 0..2 {
            for i in 0..24 {
                for j in 0..60 {
                    if !found {
                        if i == h && j == m {
                            found = true;
                        }
                    } else {
                        let a = i / 10;
                        let b = i % 10;
                        let c = j / 10;
                        let d = j % 10;
                        let next_set = 1 << a | 1 << b | 1 << c | 1 << d;
                        if (next_set | set) == set {
                            return format!("{}{}:{}{}", a, b, c, d);
                        }
                    }
                }
            }
        }
        "".to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #681](https://leetcode.cn/problems/next-closest-time/description/) · [LeetCode #681](https://leetcode.com/problems/next-closest-time/description/)。

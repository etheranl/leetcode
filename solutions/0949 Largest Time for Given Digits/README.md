# [949. 给定数字能组成的最大时间 (Largest Time for Given Digits)](https://leetcode.cn/problems/largest-time-for-given-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-time-for-given-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-time-for-given-digits/description/) | 源码：[JavaScript](./949%20Largest%20Time%20for%20Given%20Digits.js) · [Go](./949%20Largest%20Time%20for%20Given%20Digits.go) · [Rust](./949%20Largest%20Time%20for%20Given%20Digits.rs)

## 题目描述

<p>给定一个由 4 位数字组成的数组，返回可以设置的符合 24 小时制的最大时间。</p>

<p>24 小时格式为 <code>"HH:MM"</code> ，其中 <code>HH</code> 在 <code>00</code> 到 <code>23</code> 之间，<code>MM</code> 在 <code>00</code> 到 <code>59</code> 之间。最小的 24 小时制时间是 <code>00:00</code> ，而最大的是 <code>23:59</code> 。从 00:00 （午夜）开始算起，过得越久，时间越大。</p>

<p>以长度为 5 的字符串，按 <code>"HH:MM"</code> 格式返回答案。如果不能确定有效时间，则返回空字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4]
<strong>输出：</strong>"23:41"
<strong>解释：</strong>有效的 24 小时制时间是 "12:34"，"12:43"，"13:24"，"13:42"，"14:23"，"14:32"，"21:34"，"21:43"，"23:14" 和 "23:41" 。这些时间中，"23:41" 是最大时间。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [5,5,5,5]
<strong>输出：</strong>""
<strong>解释：</strong>不存在有效的 24 小时制时间，因为 "55:55" 无效。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,0,0,0]
<strong>输出：</strong>"00:00"
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,0,1,0]
<strong>输出：</strong>"10:00"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>arr.length == 4</code></li>
	<li><code>0 <= arr[i] <= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举时分 + 计数验证

> **思考**
>
> 四个数字组成最大合法时刻。合法时分一共 $24\times 60$ 种，从大到小枚举 $h,m$，用计数数组判断四位是否恰为给定数字，第一个命中即为答案。

从大到小枚举合法时分 $h \in [0,23]$、 $m \in [0,59]$，用计数数组判断四个数字是否恰好等于给定数组。第一个命中的就是最大合法时间。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumerate Hours and Minutes

> **Thinking**
>
> Form the latest valid time from four digits. There are only $24\times 60$ legal hour-minute pairs. Enumerate them from large to small and accept the first whose digit counts match the input.

Enumerate valid hours $h \in [0,23]$ and minutes $m \in [0,59]$ from large to small, and use a count array to check whether the four digits match the input. The first hit is the latest valid time.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 4 个数字 arr"]) --> A["统计 arr 中 0..9 的频次"]
    A --> B["从大到小枚举小时 h=23..0 与分钟 m=59..0"]
    B --> C["拆分 h, m 为 4 位数字并统计频次"]
    C --> D{"4 位频次与 arr 完全一致?"}
    D -->|"是"| E(["格式化返回 HH:MM"])
    D -->|"否"| B
    B --> Z(["全部枚举无解则返回空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[949 Largest Time for Given Digits.js](./949%20Largest%20Time%20for%20Given%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-time-for-given-digits/description/
 */

/**
 * @param {number[]} arr
 * @return {string}
 */
var largestTimeFromDigits = function(arr) {
  let result = '';
  helper(arr, new Array(4).fill(false), []);
  return result;

  function helper(digits, used, current) {
    if (current.length === 4) {
      const hours = parseInt(current.slice(0, 2).join(''));
      const minutes = parseInt(current.slice(2).join(''));
      if (hours <= 23 && minutes <= 59) {
        const time = `${current[0]}${current[1]}:${current[2]}${current[3]}`;
        if (time > result) result = time;
      }
      return;
    }

    for (let i = 0; i < digits.length; i++) {
      if (!used[i]) {
        used[i] = true;
        current.push(digits[i]);
        helper(digits, used, current);
        current.pop();
        used[i] = false;
      }
    }
  }
};
```

### Go

> 源码：[949 Largest Time for Given Digits.go](./949%20Largest%20Time%20for%20Given%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/largest-time-for-given-digits/description/

func largestTimeFromDigits(arr []int) string {
	ans := -1
	for i := 0; i < 4; i++ {
		for j := 0; j < 4; j++ {
			for k := 0; k < 4; k++ {
				if i != j && j != k && i != k {
					h := arr[i]*10 + arr[j]
					m := arr[k]*10 + arr[6-i-j-k]
					if h < 24 && m < 60 {
						ans = max(ans, h*60+m)
					}
				}
			}
		}
	}
	if ans < 0 {
		return ""
	}
	return fmt.Sprintf("%02d:%02d", ans/60, ans%60)
}
```

### Rust

> 源码：[949 Largest Time for Given Digits.rs](./949%20Largest%20Time%20for%20Given%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-time-for-given-digits/description/

impl Solution {
    pub fn largest_time_from_digits(arr: Vec<i32>) -> String {
        let [a, b, c, d] = arr.try_into().unwrap();
        let mut arr = [a as u8, b as u8, c as u8, d as u8];

        arr.sort_unstable();

        let [a, b, c, d] = arr;

        for (h1, rest) in [
            (d, [(c, [[b, a], [a, b]]), (b, [[c, a], [a, c]]), (a, [[c, b], [b, c]])]),
            (c, [(d, [[b, a], [a, b]]), (b, [[d, a], [a, d]]), (a, [[d, b], [b, d]])]),
            (b, [(d, [[c, a], [a, c]]), (c, [[d, a], [a, d]]), (a, [[d, c], [c, d]])]),
            (a, [(d, [[c, b], [b, c]]), (c, [[d, b], [b, d]]), (b, [[d, c], [c, d]])]),
        ] {
            match h1 {
                0 | 1 => {
                    for (h2, rest) in rest {
                        for [m1, m2] in rest {
                            if m1 < 6 {
                                return format!("{h1}{h2}:{m1}{m2}");
                            }
                        }
                    }
                }
                2 => {
                    for (h2, rest) in rest {
                        if h2 < 4 {
                            for [m1, m2] in rest {
                                if m1 < 6 {
                                    return format!("{h1}{h2}:{m1}{m2}");
                                }
                            }
                        }
                    }
                }
                _ => {}
            }
        }

        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #949](https://leetcode.cn/problems/largest-time-for-given-digits/description/) · [LeetCode #949](https://leetcode.com/problems/largest-time-for-given-digits/description/)。

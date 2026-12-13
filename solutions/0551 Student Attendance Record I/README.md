# [551. 学生出勤记录 I (Student Attendance Record I)](https://leetcode.cn/problems/student-attendance-record-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/student-attendance-record-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/student-attendance-record-i/description/) | 源码：[JavaScript](./551%20Student%20Attendance%20Record%20I.js) · [Go](./551%20Student%20Attendance%20Record%20I.go) · [Rust](./551%20Student%20Attendance%20Record%20I.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 表示一个学生的出勤记录，其中的每个字符用来标记当天的出勤情况（缺勤、迟到、到场）。记录中只含下面三种字符：</p>

<ul>
	<li><code>'A'</code>：Absent，缺勤</li>
	<li><code>'L'</code>：Late，迟到</li>
	<li><code>'P'</code>：Present，到场</li>
</ul>

<p>如果学生能够 <strong>同时</strong> 满足下面两个条件，则可以获得出勤奖励：</p>

<ul>
	<li>按 <strong>总出勤</strong> 计，学生缺勤（<code>'A'</code>）<strong>严格</strong> 少于两天。</li>
	<li>学生 <strong>不会</strong> 存在 <strong>连续</strong> 3 天或 <strong>连续</strong> 3 天以上的迟到（<code>'L'</code>）记录。</li>
</ul>

<p>如果学生可以获得出勤奖励，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "PPALLP"
<strong>输出：</strong>true
<strong>解释：</strong>学生缺勤次数少于 2 次，且不存在 3 天或以上的连续迟到记录。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "PPALLL"
<strong>输出：</strong>false
<strong>解释：</strong>学生最后三天连续迟到，所以不满足出勤奖励的条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 为 <code>'A'</code>、<code>'L'</code> 或 <code>'P'</code></li>
</ul>

## 解题思路（中文）

### 方法一：字符串遍历

> **思考**
>
> 合法记录至多一个 `'A'`，且不能有连续三个 `'L'`。扫描一遍计数即可，无需正则。
>
> 统计 `'A'` 的个数，并检查是否出现子串 `LLL`。两者同时满足则返回真。字符串长度不超过 $1000$，线性扫描足够。

我们可以遍历字符串 $s$，记录字符 `'A'` 和字符串 `"LLL"` 的出现次数。如果字符 `'A'` 的出现次数小于 $2$，且字符串 `"LLL"` 没有出现过，则可以将该字符串视作记录合法，返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A valid record has at most one `'A'` and no three consecutive `'L'`s. One scan is enough; a regular expression is unnecessary.
>
> Count `'A'` and test for the substring `LLL`. Both checks must pass. Lengths are at most $1000$, so a linear pass suffices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入出勤字符串 s"]) --> A{"字符 A 个数是否小于 2?"}
    A -->|"否"| F(["返回 false"])
    A -->|"是"| B{"是否不含连续迟到子串 LLL?"}
    B -->|"是"| Z(["返回 true"])
    B -->|"否"| F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[551 Student Attendance Record I.js](./551%20Student%20Attendance%20Record%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/student-attendance-record-i/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkRecord = function (s) {
  return s.indexOf('A') === s.lastIndexOf('A') && !s.includes('LLL');
};
```

### Go

> 源码：[551 Student Attendance Record I.go](./551%20Student%20Attendance%20Record%20I.go)

```go
// @desc see:https://leetcode.com/problems/student-attendance-record-i/description/

func checkRecord(s string) bool {
	return strings.Count(s, "A") < 2 && !strings.Contains(s, "LLL")
}
```

### Rust

> 源码：[551 Student Attendance Record I.rs](./551%20Student%20Attendance%20Record%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/student-attendance-record-i/description/

impl Solution {
    pub fn check_record(s: String) -> bool {
        let mut absent = false;
        let mut late = 0;

        for c in s.bytes() {
            match c {
                b'A' => {
                    if absent {
                        return false;
                    }

                    absent = true;
                    late = 0;
                }
                b'L' => {
                    if late == 2 {
                        return false;
                    }

                    late += 1;
                }
                _ => late = 0,
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #551](https://leetcode.cn/problems/student-attendance-record-i/description/) · [LeetCode #551](https://leetcode.com/problems/student-attendance-record-i/description/)。

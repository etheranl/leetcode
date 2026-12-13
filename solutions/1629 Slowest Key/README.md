# [1629. 按键持续时间最长的键 (Slowest Key)](https://leetcode.cn/problems/slowest-key/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/slowest-key/description/) · [LeetCode 英文题面](https://leetcode.com/problems/slowest-key/description/) | 源码：[JavaScript](./1629%20Slowest%20Key.js) · [Go](./1629%20Slowest%20Key.go) · [Rust](./1629%20Slowest%20Key.rs)

## 题目描述

<p>LeetCode 设计了一款新式键盘，正在测试其可用性。测试人员将会点击一系列键（总计 <code>n</code> 个），每次一个。</p>

<p>给你一个长度为 <code>n</code> 的字符串 <code>keysPressed</code> ，其中 <code>keysPressed[i]</code> 表示测试序列中第 <code>i</code> 个被按下的键。<code>releaseTimes</code> 是一个升序排列的列表，其中 <code>releaseTimes[i]</code> 表示松开第 <code>i</code> 个键的时间。字符串和数组的 <strong>下标都从 0 开始</strong> 。第 <code>0</code> 个键在时间为 <code>0</code> 时被按下，接下来每个键都 <strong>恰好</strong> 在前一个键松开时被按下。</p>

<p>测试人员想要找出按键 <strong>持续时间最长</strong> 的键。第 <code>i</code><sup> </sup>次按键的持续时间为 <code>releaseTimes[i] - releaseTimes[i - 1]</code> ，第 <code>0</code> 次按键的持续时间为 <code>releaseTimes[0]</code> 。</p>

<p>注意，测试期间，同一个键可以在不同时刻被多次按下，而每次的持续时间都可能不同。</p>

<p>请返回单次按键 <strong>持续时间最长</strong> 的键，如果有多个这样的键，则返回 <strong>按字母顺序排列最大</strong> 的那个键。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>releaseTimes = [9,29,49,50], keysPressed = "cbcd"
<strong>输出：'</strong>c'
<strong>解释：</strong>按键顺序和持续时间如下：
按下 'c' ，持续时间 9（时间 0 按下，时间 9 松开）
按下 'b' ，持续时间 29 - 9 = 20（松开上一个键的时间 9 按下，时间 29 松开）
按下 'c' ，持续时间 49 - 29 = 20（松开上一个键的时间 29 按下，时间 49 松开）
按下 'd' ，持续时间 50 - 49 = 1（松开上一个键的时间 49 按下，时间 50 松开）
按键持续时间最长的键是 'b' 和 'c'（第二次按下时），持续时间都是 20
'c' 按字母顺序排列比 'b' 大，所以答案是 'c'
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>releaseTimes = [12,23,36,46,62], keysPressed = "spuda"
<strong>输出：'</strong>a'
<strong>解释：</strong>按键顺序和持续时间如下：
按下 's' ，持续时间 12
按下 'p' ，持续时间 23 - 12 = 11
按下 'u' ，持续时间 36 - 23 = 13
按下 'd' ，持续时间 46 - 36 = 10
按下 'a' ，持续时间 62 - 46 = 16
按键持续时间最长的键是 'a' ，持续时间 16</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>releaseTimes.length == n</code></li>
	<li><code>keysPressed.length == n</code></li>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= releaseTimes[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>releaseTimes[i] &lt; releaseTimes[i+1]</code></li>
	<li><code>keysPressed</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按键时长由相邻释放时间之差给出，序列长度不超过 $1000$，一遍扫描即可同时维护最长时长与对应字符。
>
> 时长严格更大则更新；相等则取字典序更大的键。第一个键的时长就是 $\textit{releaseTimes}[0]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Durations are differences of consecutive release times. With length at most $1000$, one scan can track the longest duration and its key.
>
> Replace the answer on a strictly longer duration; on a tie take the lexicographically larger key. The first key lasts $\textit{releaseTimes}[0]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 releaseTimes 与 keysPressed"]) --> A["初始化 maxDur = releaseTimes[0], ans = keys[0]"]
    A --> B["从 i = 1 遍历每次按键"]
    B --> C["计算本次时长 dur = releaseTimes[i] - releaseTimes[i-1]"]
    C --> D{"dur 大于 maxDur 或相等且键更大?"}
    D -->|"是"| E["更新 maxDur 与 ans = keys[i]"]
    D -->|"否"| F["保持原最优键"]
    E --> G{"遍历完成?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最长按键 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1629 Slowest Key.js](./1629%20Slowest%20Key.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/slowest-key/description/
 */

/**
 * @param {number[]} releaseTimes
 * @param {string} keysPressed
 * @return {character}
 */
var slowestKey = function(releaseTimes, keysPressed) {
  let maxDuration = releaseTimes[0];
  let result = keysPressed[0];

  for (let i = 1; i < releaseTimes.length; i++) {
    const duration = releaseTimes[i] - releaseTimes[i - 1];
    if (duration > maxDuration || (duration === maxDuration && keysPressed[i] > result)) {
      maxDuration = duration;
      result = keysPressed[i];
    }
  }

  return result;
};
```

### Go

> 源码：[1629 Slowest Key.go](./1629%20Slowest%20Key.go)

```go
// @desc see:https://leetcode.com/problems/slowest-key/description/

func slowestKey(releaseTimes []int, keysPressed string) byte {
	ans := keysPressed[0]
	mx := releaseTimes[0]
	for i := 1; i < len(releaseTimes); i++ {
		d := releaseTimes[i] - releaseTimes[i-1]
		if d > mx || (d == mx && keysPressed[i] > ans) {
			mx = d
			ans = keysPressed[i]
		}
	}
	return ans
}
```

### Rust

> 源码：[1629 Slowest Key.rs](./1629%20Slowest%20Key.rs)

```rust
// @desc see:https://leetcode.com/problems/slowest-key/description/

impl Solution {
    pub fn slowest_key(release_times: Vec<i32>, keys_pressed: String) -> char {
        let mut time = 0;
        let mut state = 0; // High 56 bits for duration, low 8 bits for key.

        for (&release_time, key) in release_times.iter().zip(keys_pressed.bytes()) {
            state = state.max((u64::from((release_time - time).cast_unsigned()) << 8) | u64::from(key));
            time = release_time;
        }

        char::from(state as u8)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1629](https://leetcode.cn/problems/slowest-key/description/) · [LeetCode #1629](https://leetcode.com/problems/slowest-key/description/)。

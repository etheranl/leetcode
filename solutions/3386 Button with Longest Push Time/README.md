# [3386. 按下时间最长的按钮 (Button with Longest Push Time)](https://leetcode.cn/problems/button-with-longest-push-time/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/button-with-longest-push-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/button-with-longest-push-time/description/) | 源码：[JavaScript](./3386%20Button%20with%20Longest%20Push%20Time.js) · [Go](./3386%20Button%20with%20Longest%20Push%20Time.go) · [Rust](./3386%20Button%20with%20Longest%20Push%20Time.rs)

## 题目描述

<p>给你一个二维数组 <code>events</code>，表示孩子在键盘上按下一系列按钮触发的按钮事件。</p>

<p>每个 <code>events[i] = [index<sub>i</sub>, time<sub>i</sub>]</code> 表示在时间 <code>time<sub>i</sub></code> 时，按下了下标为 <code>index<sub>i</sub></code> 的按钮。</p>

<ul>
	<li>数组按照 <code>time</code> 的递增顺序<strong>排序</strong>。</li>
	<li>按下一个按钮所需的时间是连续两次按钮按下的时间差。按下第一个按钮所需的时间就是其时间戳。</li>
</ul>

<p>返回按下时间&nbsp;<strong>最长&nbsp;</strong>的按钮的 <code>index</code>。如果有多个按钮的按下时间相同，则返回 <code>index</code> 最小的按钮。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[1,2],[2,5],[3,9],[1,15]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 1 的按钮在时间 2 被按下。</li>
	<li>下标为 2 的按钮在时间 5 被按下，因此按下时间为 <code>5 - 2 = 3</code>。</li>
	<li>下标为 3 的按钮在时间 9 被按下，因此按下时间为 <code>9 - 5 = 4</code>。</li>
	<li>下标为 1 的按钮再次在时间 15 被按下，因此按下时间为 <code>15 - 9 = 6</code>。</li>
</ul>

<p>最终，下标为 1 的按钮按下时间最长，为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[10,5],[1,7]]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 10 的按钮在时间 5 被按下。</li>
	<li>下标为 1 的按钮在时间 7 被按下，因此按下时间为 <code>7 - 5 = 2</code>。</li>
</ul>

<p>最终，下标为 10 的按钮按下时间最长，为 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= events.length &lt;= 1000</code></li>
	<li><code>events[i] == [index<sub>i</sub>, time<sub>i</sub>]</code></li>
	<li><code>1 &lt;= index<sub>i</sub>, time<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li>输入保证数组 <code>events</code> 按照 <code>time<sub>i</sub></code> 的递增顺序排序。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 按下时长为相邻事件的时间差，第一个按钮的时长即其时间戳。 $n \le 1000$，扫一遍即可。
>
> 维护当前最长时长与对应下标；时长更大，或时长相同但下标更小，则更新。
>
> 事件已按时间排序，不必再排序。

我们定义两个变量 $\textit{ans}$ 和 $t$，分别表示按下时间最长的按钮的索引和按下时间。

接下来，我们从下标 $k = 1$ 开始遍历数组 $\textit{events}$，对于每个 $k$，我们计算当前按钮的按下时间 $d = \textit{t2} - \textit{t1}$，其中 $\textit{t2}$ 是当前按钮的按下时间，而 $\textit{t1}$ 是前一个按钮的按下时间。如果 $d > t$ 或者 $d = t$ 且当前按钮的索引 $i$ 小于 $\textit{ans}$，我们更新 $\textit{ans} = i$ 和 $t = d$。

最后，我们返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{events}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A press lasts the gap between consecutive events; the first button lasts its timestamp. With $n \le 1000$ one scan is enough.
>
> Keep the best duration and index; replace them when the duration is larger, or equal with a smaller index.
>
> Events are already sorted by time.

We define two variables $\textit{ans}$ and $t$, representing the index of the button with the longest press time and the press time, respectively.

Next, we start traversing the array $\textit{events}$ from index $k = 1$. For each $k$, we calculate the press time of the current button $d = \textit{t2} - \textit{t1}$, where $\textit{t2}$ is the press time of the current button and $\textit{t1}$ is the press time of the previous button. If $d > t$ or $d = t$ and the index $i$ of the current button is less than $\textit{ans}$, we update $\textit{ans} = i$ and $t = d$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{events}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入按时间排序的 events"]) --> A["用 events[0] 初始化按钮 ans 与最长时长 t"]
    A --> B["从 k = 1 起遍历后续事件计算差值 d"]
    B --> C{"d 大于 t 或 (d 等于 t 且下标更小)?"}
    C -->|"是"| D["更新最长时长 t = d 及按钮 ans"]
    C -->|"否"| B
    D --> B
    B --> Z(["返回按下最久的按钮索引 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3386 Button with Longest Push Time.js](./3386%20Button%20with%20Longest%20Push%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/button-with-longest-push-time/description/
 */

/**
 * @param {number[][]} events
 * @return {number}
 */
function buttonWithLongestTime(events) {
    let [ans, t] = events[0];
    for(let k = 1; k < events.length; ++k){
        const [i, t2] = events[k];
        const d = t2 - events[k - 1][1];
        if (d > t || d === t && i < ans) {
            ans = i;
            t = d;
        }
    }
    return ans;
}
```

### Go

> 源码：[3386 Button with Longest Push Time.go](./3386%20Button%20with%20Longest%20Push%20Time.go)

```go
// @desc see:https://leetcode.com/problems/button-with-longest-push-time/description/

func buttonWithLongestTime(events [][]int) int {
	ans, t := events[0][0], events[0][1]
	for k, e := range events[1:] {
		i, t2, t1 := e[0], e[1], events[k][1]
		d := t2 - t1
		if d > t || (d == t && i < ans) {
			ans, t = i, d
		}
	}
	return ans
}
```

### Rust

> 源码：[3386 Button with Longest Push Time.rs](./3386%20Button%20with%20Longest%20Push%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/button-with-longest-push-time/description/

use std::cmp::Ordering;

impl Solution {
    pub fn button_with_longest_time(events: Vec<Vec<i32>>) -> i32 {
        let mut max_index = 0;
        let mut max_duration = 0;
        let mut prev_index = 0;
        let mut prev_time = 0;

        events
            .iter()
            .filter_map(|event| <[i32; 2]>::try_from(event.as_slice()).ok())
            .map(|event| event.map(i32::cast_unsigned))
            .for_each(|[index, time]| {
                let duration = time - prev_time;

                match duration.cmp(&max_duration) {
                    Ordering::Less => {}
                    Ordering::Equal => {
                        if index < max_index {
                            max_index = index;
                        }
                    }
                    Ordering::Greater => {
                        max_duration = duration;
                        max_index = index;
                    }
                }

                prev_index = index;
                prev_time = time;
            });

        max_index.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3386](https://leetcode.cn/problems/button-with-longest-push-time/description/) · [LeetCode #3386](https://leetcode.com/problems/button-with-longest-push-time/description/)。

# [3921. 分数验证器 (Score Validator)](https://leetcode.cn/problems/score-validator/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/score-validator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/score-validator/description/) | 源码：[JavaScript](./3921%20Score%20Validator.js) · [Go](./3921%20Score%20Validator.go) · [Rust](./3921%20Score%20Validator.rs)

## 题目描述

<p>给你一个字符串数组 <code>events</code>。</p>

<p>一开始，<code>score = 0</code> 且 <code>counter = 0</code>。<code>events</code> 中的每个元素为以下之一：</p>

<ul>
	<li><code>"0"</code>, <code>"1"</code>, <code>"2"</code>, <code>"3"</code>, <code>"4"</code>, <code>"6"</code>：将该值加到总得分中。</li>
	<li><code>"W"</code>：计数器加 1。不增加得分。</li>
	<li><code>"WD"</code>：总得分加 1。</li>
	<li><code>"NB"</code>：总得分加 1。</li>
</ul>

<p>从左到右处理数组。当满足以下任一条件时停止处理：</p>

<ul>
	<li><code>events</code> 中的所有元素都已处理完毕，或</li>
	<li>计数器变为 10。</li>
</ul>

<p>返回一个整数数组 <code>[score, counter]</code>，其中：</p>

<ul>
	<li><code>score</code> 是最终的总得分。</li>
	<li><code>counter</code> 是最终的计数器值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = ["1","4","W","6","WD"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[12,1]</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>事件</th>
			<th>得分</th>
			<th>计数器</th>
		</tr>
		<tr>
			<td><code>"1"</code></td>
			<td>1</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"4"</code></td>
			<td>5</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"W"</code></td>
			<td>5</td>
			<td>1</td>
		</tr>
		<tr>
			<td><code>"6"</code></td>
			<td>11</td>
			<td>1</td>
		</tr>
		<tr>
			<td><code>"WD"</code></td>
			<td>12</td>
			<td>1</td>
		</tr>
	</tbody>
</table>

<p>最终结果：<code>[12, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = ["WD","NB","0","4","4"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[10,0]</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>事件</th>
			<th>得分</th>
			<th>计数器</th>
		</tr>
		<tr>
			<td><code>"WD"</code></td>
			<td>1</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"NB"</code></td>
			<td>2</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"0"</code></td>
			<td>2</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"4"</code></td>
			<td>6</td>
			<td>0</td>
		</tr>
		<tr>
			<td><code>"4"</code></td>
			<td>10</td>
			<td>0</td>
		</tr>
	</tbody>
</table>

<p>最终结果：<code>[10, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = ["W","W","W","W","W","W","W","W","W","W","W"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,10]</span></p>

<p><strong>解释：</strong></p>

<p>出现 10 次 <code>"W"</code> 后，计数器达到 10，因此停止处理。剩余的事件将被忽略。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= events.length &lt;= 1000</code></li>
	<li><code>events[i]</code> 是 <code>"0"</code>、<code>"1"</code>、<code>"2"</code>、<code>"3"</code>、<code>"4"</code>、<code>"6"</code>、<code>"W"</code>、<code>"WD"</code> 或 <code>"NB"</code> 之一。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 事件种类有限且长度为 $1000$，直接按题意累加即可，不必设计更复杂的结构。
>
> 数字串加到得分；`W` 使计数器加一，达到 $10$ 则停止；`WD` 与 `NB` 均使得分加一。扫描一遍得到最终得分与计数器。
>
> 实现上用 $\textit{isdigit}$ 区分得分类事件，其余分支处理计数器与加一分的宽球。

我们可以直接模拟题目中描述的过程来计算最终的得分和计数器值。

首先，我们初始化两个变量 $\textit{score}$ 和 $\textit{counter}$，分别表示当前的总得分和计数器值。然后我们遍历数组 $\textit{events}$ 中的每个事件，根据事件的类型来更新 $\textit{score}$ 和 $\textit{counter}$ 的值：

- 如果事件是数字字符串，我们将该数字转换为整数并加到 $\textit{score}$ 中。
- 如果事件是字符串 "W"，我们将 $\textit{counter}$ 加 1，并检查是否达到了 10，如果达到了就停止处理。
- 否则（事件是 "WD" 或 "NB"），我们将 $\textit{score}$ 加 1。

在处理完所有事件或者计数器达到 10 后，我们返回一个数组，包含最终的 $\textit{score}$ 和 $\textit{counter}$ 的值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{events}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> There are only a few event kinds and the list is at most length $1000$, so a direct simulation is enough.
>
> A digit string adds to the score; `W` increments the counter and stops at $10$; `WD` and `NB` each add one to the score. One scan yields the final pair.
>
> $\textit{isdigit}$ separates scoring events; the remaining branches handle the wicket counter and extras.

We can directly simulate the process described in the problem to calculate the final score and counter value.

First, we initialize two variables $\textit{score}$ and $\textit{counter}$, representing the current total score and counter value respectively. Then we iterate through each event in the array $\textit{events}$ and update $\textit{score}$ and $\textit{counter}$ based on the event type:

- If the event is a numeric string, we convert it to an integer and add it to $\textit{score}$.
- If the event is the string `"W"`, we increment $\textit{counter}$ by 1 and check if it has reached 10; if so, we stop processing.
- Otherwise (the event is `"WD"` or `"NB"`), we add 1 to $\textit{score}$.

After processing all events or when the counter reaches 10, we return an array containing the final values of $\textit{score}$ and $\textit{counter}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{events}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入事件数组 events"]) --> A["初始化 score=0 与 counter=0"]
    A --> B["顺序扫描事件 event"]
    B --> C{"event 类型判断?"}
    C -->|"纯数字"| D["score 累加数值"]
    C -->|"等于 W"| E["counter 加 1 并判满 10 终止"]
    C -->|"WD 或 NB"| F["score 加 1"]
    D --> B
    E -->|"未满 10"| B
    E -->|"满 10 跳出"| Z(["返回 score 与 counter"])
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3921 Score Validator.js](./3921%20Score%20Validator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/score-validator/description/
 */

/**
 * @param {string[]} events
 * @return {number[]}
 */
function scoreValidator(events) {
    let score = 0;
    let counter = 0;
    for (const event of events){
        if (/^\d+$/.test(event)) {
            score += parseInt(event);
        } else if (event === 'W') {
            counter++;
            if (counter === 10) {
                break;
            }
        } else {
            score++;
        }
    }
    return [
        score,
        counter
    ];
}
```

### Go

> 源码：[3921 Score Validator.go](./3921%20Score%20Validator.go)

```go
// @desc see:https://leetcode.com/problems/score-validator/description/

func scoreValidator(events []string) []int {
	score := 0
	counter := 0
	for _, event := range events {
		if num, err := strconv.Atoi(event); err == nil {
			score += num
		} else if event == "W" {
			counter++
			if counter == 10 {
				break
			}
		} else {
			score++
		}
	}
	return []int{score, counter}
}
```

### Rust

> 源码：[3921 Score Validator.rs](./3921%20Score%20Validator.rs)

```rust
// @desc see:https://leetcode.com/problems/score-validator/description/

impl Solution {
    pub fn score_validator(events: Vec<String>) -> Vec<i32> {
        let mut score = 0;
        let mut counter = 0;

        for event in events {
            score += match event.as_str() {
                "0" => continue,
                "2" => 2,
                "3" => 3,
                "4" => 4,
                "6" => 6,
                "W" => {
                    counter += 1;

                    if counter == 10 {
                        break;
                    }

                    continue;
                }
                _ => 1,
            };
        }

        vec![score, counter]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3921](https://leetcode.cn/problems/score-validator/description/) · [LeetCode #3921](https://leetcode.com/problems/score-validator/description/)。

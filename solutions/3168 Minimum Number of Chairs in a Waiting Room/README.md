# [3168. 候诊室中的最少椅子数 (Minimum Number of Chairs in a Waiting Room)](https://leetcode.cn/problems/minimum-number-of-chairs-in-a-waiting-room/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-chairs-in-a-waiting-room/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/) | 源码：[JavaScript](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.js) · [Go](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.go) · [Rust](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，模拟每秒钟的事件 <code>i</code>：</p>

<ul>
	<li>如果 <code>s[i] == 'E'</code>，表示有一位顾客进入候诊室并占用一把椅子。</li>
	<li>如果 <code>s[i] == 'L'</code>，表示有一位顾客离开候诊室，从而释放一把椅子。</li>
</ul>

<p>返回保证每位进入候诊室的顾客都能有椅子坐的<strong> 最少 </strong>椅子数，假设候诊室最初是 <strong>空的 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "EEEEEEE"</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>每秒后都有一个顾客进入候诊室，没有人离开。因此，至少需要 7 把椅子。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "ELELEEL"</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>假设候诊室里有 2 把椅子。下表显示了每秒钟等候室的状态。</p>
</div>
<table>
	<tbody>
		<tr>
			<th>秒</th>
			<th>事件</th>
			<th>候诊室的人数</th>
			<th>可用的椅子数</th>
		</tr>
		<tr>
			<td>0</td>
			<td>Enter</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td>1</td>
			<td>Leave</td>
			<td>0</td>
			<td>2</td>
		</tr>
		<tr>
			<td>2</td>
			<td>Enter</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td>3</td>
			<td>Leave</td>
			<td>0</td>
			<td>2</td>
		</tr>
		<tr>
			<td>4</td>
			<td>Enter</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td>5</td>
			<td>Enter</td>
			<td>2</td>
			<td>0</td>
		</tr>
		<tr>
			<td>6</td>
			<td>Leave</td>
			<td>1</td>
			<td>1</td>
		</tr>
	</tbody>
</table>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "ELEELEELLL"</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>假设候诊室里有 3 把椅子。下表显示了每秒钟等候室的状态。</p>
</div>
<table>
	<tbody>
		<tr>
			<th>秒</th>
			<th>事件</th>
			<th>候诊室的人数</th>
			<th>可用的椅子数</th>
		</tr>
		<tr>
			<td>0</td>
			<td>Enter</td>
			<td>1</td>
			<td>2</td>
		</tr>
		<tr>
			<td>1</td>
			<td>Leave</td>
			<td>0</td>
			<td>3</td>
		</tr>
		<tr>
			<td>2</td>
			<td>Enter</td>
			<td>1</td>
			<td>2</td>
		</tr>
		<tr>
			<td>3</td>
			<td>Enter</td>
			<td>2</td>
			<td>1</td>
		</tr>
		<tr>
			<td>4</td>
			<td>Leave</td>
			<td>1</td>
			<td>2</td>
		</tr>
		<tr>
			<td>5</td>
			<td>Enter</td>
			<td>2</td>
			<td>1</td>
		</tr>
		<tr>
			<td>6</td>
			<td>Enter</td>
			<td>3</td>
			<td>0</td>
		</tr>
		<tr>
			<td>7</td>
			<td>Leave</td>
			<td>2</td>
			<td>1</td>
		</tr>
		<tr>
			<td>8</td>
			<td>Leave</td>
			<td>1</td>
			<td>2</td>
		</tr>
		<tr>
			<td>9</td>
			<td>Leave</td>
			<td>0</td>
			<td>3</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>s</code> 仅由字母 <code>'E'</code> 和 <code>'L'</code> 组成。</li>
	<li><code>s</code> 表示一个有效的进出序列。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> `E` 来人、`L` 离开，椅子用完才能新买且不可搬走。模拟人数峰值即可，无需真正排队。
>
> 空闲椅可立刻复用：来人时若有空椅则占用，否则总椅数加一；离开则空椅加一。
>
> 维护 $\textit{cnt}$ 与 $\textit{left}$，扫完 $s$ 后 $\textit{cnt}$ 即最少椅子数。

我们用变量 $\textit{cnt}$ 来记录当前需要的椅子数，用变量 $\textit{left}$ 来记录当前剩余的空椅子数。遍历字符串 $s$，如果当前字符是 'E'，那么如果有剩余的空椅子，就直接使用一个空椅子，否则需要增加一个椅子；如果当前字符是 'L'，那么剩余的空椅子数加一。

遍历结束后，返回 $\textit{cnt}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> `E` arrives and `L` leaves; chairs are bought only when none are free and never discarded. The peak occupancy is the answer.
>
> A free chair is reused immediately: an arrival takes one if available, otherwise $\textit{cnt}$ grows; a leaving increments free chairs.
>
> Track $\textit{cnt}$ and $\textit{left}$ across $s$. The final $\textit{cnt}$ is the minimum number of chairs.

We use a variable $\textit{cnt}$ to record the current number of chairs needed, and a variable $\textit{left}$ to record the current number of remaining empty chairs. We traverse the string `s`. If the current character is 'E', then if there are remaining empty chairs, we directly use one empty chair, otherwise we need to add a chair; if the current character is 'L', then the number of remaining empty chairs increases by one.

After the traversal, we return $\textit{cnt}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入事件串 s"]) --> A["初始化总椅数 cnt=0, 空椅 left=0"]
    A --> B{"遍历字符 c: 是 E?"}
    B -->|"是"| C{"left 大于 0?"}
    C -->|"是"| D["占用空椅 left -= 1"]
    C -->|"否"| E["新买椅子 cnt += 1"]
    B -->|"否"| F["人员离开 left += 1"]
    D --> B
    E --> B
    F --> Z(["遍历结束返回 cnt"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3168 Minimum Number of Chairs in a Waiting Room.js](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumChairs(s) {
    let [cnt, left] = [
        0,
        0
    ];
    for (const c of s){
        if (c === 'E') {
            if (left > 0) {
                --left;
            } else {
                ++cnt;
            }
        } else {
            ++left;
        }
    }
    return cnt;
}
```

### Go

> 源码：[3168 Minimum Number of Chairs in a Waiting Room.go](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/

func minimumChairs(s string) int {
	cnt, left := 0, 0
	for _, c := range s {
		if c == 'E' {
			if left > 0 {
				left--
			} else {
				cnt++
			}
		} else {
			left++
		}
	}
	return cnt
}
```

### Rust

> 源码：[3168 Minimum Number of Chairs in a Waiting Room.rs](./3168%20Minimum%20Number%20of%20Chairs%20in%20a%20Waiting%20Room.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/

impl Solution {
    pub fn minimum_chairs(s: String) -> i32 {
        let mut total = 0;
        let mut empty = 0;

        for c in s.bytes() {
            if c == b'E' {
                if empty == 0 {
                    total += 1;
                } else {
                    empty -= 1;
                }
            } else {
                empty += 1;
            }
        }

        total
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3168](https://leetcode.cn/problems/minimum-number-of-chairs-in-a-waiting-room/description/) · [LeetCode #3168](https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/)。

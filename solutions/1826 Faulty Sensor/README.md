# [1826. 有缺陷的传感器 (Faulty Sensor) 🔒](https://leetcode.cn/problems/faulty-sensor/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/faulty-sensor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/faulty-sensor/description/) | 源码：[JavaScript](./1826%20Faulty%20Sensor.js) · [Go](./1826%20Faulty%20Sensor.go) · [Rust](./1826%20Faulty%20Sensor.rs)

## 题目描述

<p>实验室里正在进行一项实验。为了确保数据的准确性，同时使用 <strong>两个</strong> 传感器来采集数据。您将获得2个数组 <code>sensor1</code> and <code>sensor2</code>，其中 <code>sensor1[i]</code>&nbsp;和&nbsp;<code>sensor2[i]</code>&nbsp;分别是两个传感器对<span style="">第 <code>i</code> 个</span>数据点采集到的数据。</p>

<p>但是，这种类型的传感器有可能存在缺陷，它会导致 <strong>某一个</strong> 数据点采集的数据（掉落值）被丢弃。</p>

<p>数据被丢弃后，所有在其右侧的数据点采集的数据，都会被向左移动一个位置，最后一个数据点采集的数据会被一些随机值替换。可以保证此随机值不等于掉落值。</p>

<ul>
	<li>举个例子, 如果正确的数据是&nbsp;<code>[1,2,<em><strong>3</strong></em>,4,5]</code>&nbsp;，&nbsp;此时 <code>3</code> 被丢弃了, 传感器会返回&nbsp;<code>[1,2,4,5,<em><strong>7</strong></em>]</code> (最后的位置可以是任何值, 不仅仅是&nbsp;<code>7</code>).</li>
</ul>

<p>可以确定的是，<strong>最多有一个</strong> 传感器有缺陷。请返回这个有缺陷的传感器的编号 （<code>1</code> 或 <code>2</code>）。如果任一传感器 <strong>没有缺陷</strong> ，或者 <strong>无法</strong> 确定有缺陷的传感器，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sensor1 = [2,3,4,5], sensor2 = [2,1,3,4]
<strong>输出：</strong>1
<strong>解释：</strong>传感器 2 返回了所有正确的数据.
传感器2对第二个数据点采集的数据，被传感器1丢弃了，传感器1返回的最后一个数据被替换为 5 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sensor1 = [2,2,2,2,2], sensor2 = [2,2,2,2,5]
<strong>输出：</strong>-1
<strong>解释：</strong>无法判定哪个传感器是有缺陷的。
假设任一传感器丢弃的数据是最后一位，那么，另一个传感器就能给出与之对应的输出。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>sensor1 = [2,3,2,2,3,2], sensor2 = [2,3,2,3,2,7]
<strong>输出：</strong>2
<strong>解释：</strong>传感器 1 返回了所有正确的数据.
传感器 1 对第四个数据点的采集数据，被传感器2丢失了, 传感器 2 返回的最后一个数据被替换为 7 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>sensor1.length == sensor2.length</code></li>
	<li><code>1 &lt;= sensor1.length &lt;= 100</code></li>
	<li><code>1 &lt;= sensor1[i], sensor2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 一个传感器会丢掉某个值并把后续数据前移，另一个保持正确。需要判断哪一个损坏，或无法区分。两数组只在错位后不同，暴力对齐所有丢弃位置为 $O(n^2)$，而 $n$ 虽不大，结构上只需一次错位比较。
>
> 先找到第一个不同下标 $i$，此后把 $\textit{sensor1}[i+1:]$ 与 $\textit{sensor2}[i:]$、以及反过来的一对比较。哪一侧无法对齐，即对应传感器丢失了数据；两边都能对齐则无法判定。

遍历两个数组，找到第一个不相等的位置 $i$。如果 $i \lt n - 1$，循环比较 $\textit{sensor1}[i + 1]$ 和 $\textit{sensor2}[i]$，如果不相等，说明传感器 $1$ 有缺陷，返回 $1$；否则比较 $\textit{sensor1}[i]$ 和 $\textit{sensor2}[i + 1]$，如果不相等，说明传感器 $2$ 有缺陷，返回 $2$。

遍历结束，说明无法确定有缺陷的传感器 🔒，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> One sensor drops a value and shifts the rest; the other is correct. We must name the faulty sensor or report that we cannot tell. Trying every drop index is $O(n^2)$; the arrays differ by a single shift, so one alignment check suffices.
>
> Find the first mismatch $i$, then compare $\textit{sensor1}[i+1:]$ with $\textit{sensor2}[i:]$ and the swapped pair. The side that fails to line up is the defective sensor; if both alignments work, the answer is undetermined.

Traverse both arrays, find the first unequal position $i$. If $i \lt n - 1$, loop to compare $\textit{sensor1}[i + 1]$ and $\textit{sensor2}[i]$, if they are not equal, it indicates that sensor $1$ is defective, return $1$; otherwise compare $\textit{sensor1}[i]$ and $\textit{sensor2}[i + 1]$, if they are not equal, it indicates that sensor $2$ is defective, return $2$.

If the traversal ends, it means that the defective sensor cannot be determined, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 sensor1 与 sensor2"]) --> A["找首个不同下标 i"]
    A --> B{"i ≥ n - 1?"}
    B -->|"是"| C(["无法判定, 返回 -1"])
    B -->|"否"| D["对比错位后缀确定哪侧丢失数据"]
    D --> E{"仅一侧后缀无法对齐?"}
    E -->|"sensor1 错位"| F(["返回 1"])
    E -->|"sensor2 错位"| G(["返回 2"])
    E -->|"均可对齐"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1826 Faulty Sensor.js](./1826%20Faulty%20Sensor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/faulty-sensor/description/
 */

function badSensor(sensor1, sensor2) {
    let i = 0;
    const n = sensor1.length;
    while(i < n - 1){
        if (sensor1[i] !== sensor2[i]) {
            break;
        }
        ++i;
    }
    while(i < n - 1){
        if (sensor1[i + 1] !== sensor2[i]) {
            return 1;
        }
        if (sensor1[i] !== sensor2[i + 1]) {
            return 2;
        }
        ++i;
    }
    return -1;
}
```

### Go

> 源码：[1826 Faulty Sensor.go](./1826%20Faulty%20Sensor.go)

```go
// @desc see:https://leetcode.com/problems/faulty-sensor/description/

func badSensor(sensor1 []int, sensor2 []int) int {
	i, n := 0, len(sensor1)
	for ; i < n-1 && sensor1[i] == sensor2[i]; i++ {
	}
	for ; i < n-1; i++ {
		if sensor1[i+1] != sensor2[i] {
			return 1
		}
		if sensor1[i] != sensor2[i+1] {
			return 2
		}
	}
	return -1
}
```

### Rust

> 源码：[1826 Faulty Sensor.rs](./1826%20Faulty%20Sensor.rs)

```rust
// @desc see:https://leetcode.com/problems/faulty-sensor/description/

impl Solution {
    pub fn bad_sensor(sensor1: Vec<i32>, sensor2: Vec<i32>) -> i32 {
        let p1 = bad(&sensor1, &sensor2);
        let p2 = bad(&sensor2, &sensor1);
        if p1 && !p2 {
            return 1;
        }
        if !p1 && p2 {
            return 2;
        }
        -1
    }
}

fn bad(s1: &[i32], s2: &[i32]) -> bool {
    let n1 = s1.len();
    let n2 = s2.len();
    if n1 != n2 {
        return false;
    }
    let mut i = 0;
    while i < n1 {
        if s1[i] != s2[i] {
            break;
        }
        i += 1;
    }
    if i == n1 {
        return false;
    }
    if s1[i..n1 - 1] != s2[i + 1..n2] || s1[n1 - 1] == s2[i] {
        return false;
    }

    true
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1826](https://leetcode.cn/problems/faulty-sensor/description/) · [LeetCode #1826](https://leetcode.com/problems/faulty-sensor/description/)。

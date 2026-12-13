# [1041. 困于环中的机器人 (Robot Bounded In Circle)](https://leetcode.cn/problems/robot-bounded-in-circle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/robot-bounded-in-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/robot-bounded-in-circle/description/) | 源码：[JavaScript](./1041%20Robot%20Bounded%20In%20Circle.js) · [Go](./1041%20Robot%20Bounded%20In%20Circle.go) · [Rust](./1041%20Robot%20Bounded%20In%20Circle.rs)

## 题目描述

<p>在无限的平面上，机器人最初位于&nbsp;<code>(0, 0)</code>&nbsp;处，面朝北方。注意:</p>

<ul>
	<li><strong>北方向</strong> 是y轴的正方向。</li>
	<li><strong>南方向</strong> 是y轴的负方向。</li>
	<li><strong>东方向</strong> 是x轴的正方向。</li>
	<li><strong>西方向</strong> 是x轴的负方向。</li>
</ul>

<p>机器人可以接受下列三条指令之一：</p>

<ul>
	<li><code>"G"</code>：直走 1 个单位</li>
	<li><code>"L"</code>：左转 90 度</li>
	<li><code>"R"</code>：右转 90 度</li>
</ul>

<p>机器人按顺序执行指令&nbsp;<code>instructions</code>，并一直重复它们。</p>

<p>只有在平面中存在环使得机器人永远无法离开时，返回&nbsp;<code>true</code>。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>instructions = "GGLLGG"
<strong>输出：</strong>true
<strong>解释：</strong>机器人最初在(0,0)处，面向北方。
“G”:移动一步。位置:(0,1)方向:北。
“G”:移动一步。位置:(0,2).方向:北。
“L”:逆时针旋转90度。位置:(0,2).方向:西。
“L”:逆时针旋转90度。位置:(0,2)方向:南。
“G”:移动一步。位置:(0,1)方向:南。
“G”:移动一步。位置:(0,0)方向:南。
重复指令，机器人进入循环:(0,0)——&gt;(0,1)——&gt;(0,2)——&gt;(0,1)——&gt;(0,0)。
在此基础上，我们返回true。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>instructions = "GG"
<strong>输出：</strong>false
<strong>解释：</strong>机器人最初在(0,0)处，面向北方。
“G”:移动一步。位置:(0,1)方向:北。
“G”:移动一步。位置:(0,2).方向:北。
重复这些指示，继续朝北前进，不会进入循环。
在此基础上，返回false。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>instructions = "GL"
<strong>输出：</strong>true
<strong>解释：</strong>机器人最初在(0,0)处，面向北方。
“G”:移动一步。位置:(0,1)方向:北。
“L”:逆时针旋转90度。位置:(0,1).方向:西。
“G”:移动一步。位置:(- 1,1)方向:西。
“L”:逆时针旋转90度。位置:(- 1,1)方向:南。
“G”:移动一步。位置:(- 1,0)方向:南。
“L”:逆时针旋转90度。位置:(- 1,0)方向:东方。
“G”:移动一步。位置:(0,0)方向:东方。
“L”:逆时针旋转90度。位置:(0,0)方向:北。
重复指令，机器人进入循环:(0,0)——&gt;(0,1)——&gt;(- 1,1)——&gt;(- 1,0)——&gt;(0,0)。
在此基础上，我们返回true。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= instructions.length &lt;= 100</code></li>
	<li><code>instructions[i]</code>&nbsp;仅包含&nbsp;<code>'G', 'L', 'R'</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 指令可无限重复，不能真的走无限步。一轮之后机器人的位移与朝向完全决定以后是否循环：若已回到原点，或朝向不再向北，则反复执行会在平面上转圈。
>
> 用 $k\in[0,3]$ 表示北南西东，数组 $\textit{dist}$ 记录四个方向走了多少步。左加一、右加三，前进累加当前方向。
>
> 一轮结束时南北相等且东西相等，或 $k\neq 0$，即判定为有界。

我们可以模拟机器人的行走过程，用一个变量 $k$ 表示机器人的方向，初始值为 $0$，表示机器人面向北方。变量 $k$ 的取值范围为 $[0, 3]$，分别表示机器人面向北、西、南、东。另外，我们用一个长度为 $4$ 的数组 $\textit{dist}$ 记录机器人在四个方向上行走的距离，初始值为 $[0, 0, 0, 0]$。

遍历指令字符串 $\textit{instructions}$，如果当前指令为 `'L'`，那么机器人转向西方，即 $k = (k + 1) \bmod 4$；如果当前指令为 `'R'`，那么机器人转向东方，即 $k = (k + 3) \bmod 4$；否则，机器人在当前方向上行走一步，即 $\textit{dist}[k]++$。

如果给定的指令字符串 $\textit{instructions}$ 执行一遍后，使得机器人最终回到原点，即 $\textit{dist}[0] = \textit{dist}[2]$ 且 $\textit{dist}[1] = \textit{dist}[3]$，那么机器人一定会进入循环。因为无论重复多少次指令，机器人都回到了原点，所以机器人一定会进入循环。

如果给定的指令字符串 $\textit{instructions}$ 执行一遍后，机器人没回到原点，不妨假设此时机器人位于 $(x, y)$，且方向为 $k$。

- 若 $k=0$，即机器人面向北方，那么执行第二遍指令后，坐标变化量是 $(x, y)$；继续执行第三遍指令后，坐标变化量还是 $(x, y)$...累加这些变化量，机器人最终会到 $(n \times x, n \times y)$，其中 $n$ 是一个正整数。由于机器人最终没有回到原点，即 $x \neq 0$ 或 $y \neq 0$，所以 $n \times x \neq 0$ 或 $n \times y \neq 0$，因此机器人不会进入循环；
- 若 $k=1$，即机器人面向西方，那么机器人执行第二遍指令后，坐标变化量是 $(-y, x)$；继续执行第三遍执行后，坐标变化量是 $(-x, -y)$；继续执行第四遍指令后，坐标变化量是 $(y, -x)$。累加这些坐标变化量，我们可以发现，机器人最终会回到原点 $(0, 0)$；
- 若 $k=2$，即机器人面向南方，那么执行第二遍指令后，坐标变化量是 $(-x, -y)$，累加这两次坐标变化量，我们可以发现，机器人最终会回到原点 $(0, 0)$；
- 若 $k=3$，即机器人面向东方，那么执行第二遍指令后，坐标变化量是 $(y, -x)$；继续执行第三遍指令后，坐标变化量是 $(-x, -y)$；继续执行第四遍指令后，坐标变化量是 $(-y, x)$。累加这些坐标变化量，我们可以发现，机器人最终会回到原点 $(0, 0)$。

综上所述，如果给定的指令字符串 $\textit{instructions}$ 执行一遍后，机器人回到了原点，或者机器人的方向与初始方向不同，那么机器人一定会进入循环。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为指令字符串 $\textit{instructions}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The program repeats forever, so we cannot simulate infinitely many steps. One cycle’s net displacement and heading decide boundedness: back at the origin, or no longer facing north, later cycles stay in a loop.
>
> $k\in[0,3]$ is the heading and $\textit{dist}$ counts steps on the four axes. Left adds one, right adds three, and a go increments the current axis.
>
> After one cycle we accept if north equals south and east equals west, or if $k\neq 0$.

We can simulate the robot's movement. Use a variable $k$ to represent the robot's direction, initialized to $0$, which means the robot is facing north. The variable $k$ can take values in the range $[0, 3]$, representing the robot facing north, west, south, and east, respectively. Additionally, we use an array $\textit{dist}$ of length $4$ to record the distance the robot travels in the four directions, initialized to $[0, 0, 0, 0]$.

Traverse the instruction string $\textit{instructions}$. If the current instruction is `'L'`, the robot turns west, i.e., $k = (k + 1) \bmod 4$; if the instruction is `'R'`, the robot turns east, i.e., $k = (k + 3) \bmod 4$; otherwise, the robot moves one step in the current direction, i.e., $\textit{dist}[k]++$.

If the given instruction string $\textit{instructions}$ is executed once and the robot returns to the origin, i.e., $\textit{dist}[0] = \textit{dist}[2]$ and $\textit{dist}[1] = \textit{dist}[3]$, then the robot will definitely enter a loop. This is because no matter how many times the instructions are repeated, the robot always returns to the origin, so it must enter a loop.

If the given instruction string $\textit{instructions}$ is executed once and the robot does not return to the origin, suppose the robot is at $(x, y)$ and its direction is $k$.

- If $k=0$, i.e., the robot is facing north, then after executing the instructions a second time, the coordinate change is $(x, y)$; after executing the instructions a third time, the coordinate change is still $(x, y)$... Accumulating these changes, the robot will eventually reach $(n \times x, n \times y)$, where $n$ is a positive integer. Since the robot does not return to the origin, i.e., $x \neq 0$ or $y \neq 0$, it follows that $n \times x \neq 0$ or $n \times y \neq 0$, so the robot will not enter a loop;
- If $k=1$, i.e., the robot is facing west, then after executing the instructions a second time, the coordinate change is $(-y, x)$; after executing the instructions a third time, the coordinate change is $(-x, -y)$; after executing the instructions a fourth time, the coordinate change is $(y, -x)$. Accumulating these coordinate changes, we find that the robot will eventually return to the origin $(0, 0)$;
- If $k=2$, i.e., the robot is facing south, then after executing the instructions a second time, the coordinate change is $(-x, -y)$. Accumulating these two coordinate changes, we find that the robot will eventually return to the origin $(0, 0)$;
- If $k=3$, i.e., the robot is facing east, then after executing the instructions a second time, the coordinate change is $(y, -x)$; after executing the instructions a third time, the coordinate change is $(-x, -y)$; after executing the instructions a fourth time, the coordinate change is $(-y, x)$. Accumulating these coordinate changes, we find that the robot will eventually return to the origin $(0, 0)$.

In conclusion, if the given instruction string $\textit{instructions}$ is executed once and the robot returns to the origin, or if the robot's direction is different from the initial direction, then the robot will definitely enter a loop.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the instruction string $\textit{instructions}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入指令串 instructions"]) --> A["初始化朝向 k = 0 与四向步数 dist[4]"]
    A --> B["遍历字符 c: L 令 k=(k+1)%4, R 令 k=(k+3)%4, G 令 dist[k]++"]
    B --> C{"南北相等且东西相等?"}
    C -->|"是"| D(["回到原点返回 true"])
    C -->|"否"| E{"最终朝向 k 不等于 0?"}
    E -->|"是"| D
    E -->|"否"| F(["朝北漂移返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1041 Robot Bounded In Circle.js](./1041%20Robot%20Bounded%20In%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/robot-bounded-in-circle/description/
 */

/**
 * @param {string} instructions
 * @return {boolean}
 */
function isRobotBounded(instructions) {
    const dist = new Array(4).fill(0);
    let k = 0;
    for (const c of instructions){
        if (c === 'L') {
            k = (k + 1) % 4;
        } else if (c === 'R') {
            k = (k + 3) % 4;
        } else {
            ++dist[k];
        }
    }
    return dist[0] === dist[2] && dist[1] === dist[3] || k !== 0;
}
```

### Go

> 源码：[1041 Robot Bounded In Circle.go](./1041%20Robot%20Bounded%20In%20Circle.go)

```go
// @desc see:https://leetcode.com/problems/robot-bounded-in-circle/description/

func isRobotBounded(instructions string) bool {
	dist := [4]int{}
	k := 0
	for _, c := range instructions {
		if c == 'L' {
			k = (k + 1) % 4
		} else if c == 'R' {
			k = (k + 3) % 4
		} else {
			dist[k]++
		}
	}
	return (dist[0] == dist[2] && dist[1] == dist[3]) || k != 0
}
```

### Rust

> 源码：[1041 Robot Bounded In Circle.rs](./1041%20Robot%20Bounded%20In%20Circle.rs)

```rust
// @desc see:https://leetcode.com/problems/robot-bounded-in-circle/description/

impl Solution {
    pub fn is_robot_bounded(instructions: String) -> bool {
        let mut location = (0, 0);
        let mut direction = (0_i8, 1_i8);

        for instruction in instructions.into_bytes() {
            match instruction {
                b'G' => {
                    location.0 += direction.0;
                    location.1 += direction.1;
                }
                b'L' => direction = (-direction.1, direction.0),
                _ => direction = (direction.1, -direction.0),
            }
        }

        location == (0, 0) || direction != (0, 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1041](https://leetcode.cn/problems/robot-bounded-in-circle/description/) · [LeetCode #1041](https://leetcode.com/problems/robot-bounded-in-circle/description/)。

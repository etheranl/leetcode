# [2069. 模拟行走机器人 II (Walking Robot Simulation II)](https://leetcode.cn/problems/walking-robot-simulation-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/walking-robot-simulation-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/walking-robot-simulation-ii/description/) | 源码：[JavaScript](./2069%20Walking%20Robot%20Simulation%20II.js) · [Go](./2069%20Walking%20Robot%20Simulation%20II.go) · [Rust](./2069%20Walking%20Robot%20Simulation%20II.rs)

## 题目描述

<p>给你一个在 XY 平面上的&nbsp;<code>width x height</code>&nbsp;的网格图，<strong>左下角</strong>&nbsp;的格子为&nbsp;<code>(0, 0)</code>&nbsp;，<strong>右上角</strong>&nbsp;的格子为&nbsp;<code>(width - 1, height - 1)</code>&nbsp;。网格图中相邻格子为四个基本方向之一（<code>"North"</code>，<code>"East"</code>，<code>"South"</code>&nbsp;和&nbsp;<code>"West"</code>）。一个机器人 <strong>初始</strong>&nbsp;在格子&nbsp;<code>(0, 0)</code>&nbsp;，方向为&nbsp;<code>"East"</code>&nbsp;。</p>

<p>机器人可以根据指令移动指定的 <strong>步数</strong>&nbsp;。每一步，它可以执行以下操作。</p>

<ol>
	<li>沿着当前方向尝试 <strong>往前一步</strong>&nbsp;。</li>
	<li>如果机器人下一步将到达的格子 <strong>超出了边界</strong>&nbsp;，机器人会 <strong>逆时针</strong>&nbsp;转 90 度，然后再尝试往前一步。</li>
</ol>

<p>如果机器人完成了指令要求的移动步数，它将停止移动并等待下一个指令。</p>

<p>请你实现&nbsp;<code>Robot</code>&nbsp;类：</p>

<ul>
	<li><code>Robot(int width, int height)</code>&nbsp;初始化一个&nbsp;<code>width x height</code>&nbsp;的网格图，机器人初始在&nbsp;<code>(0, 0)</code>&nbsp;，方向朝&nbsp;<code>"East"</code>&nbsp;。</li>
	<li><code>void step(int num)</code>&nbsp;给机器人下达前进&nbsp;<code>num</code>&nbsp;步的指令。</li>
	<li><code>int[] getPos()</code>&nbsp;返回机器人当前所处的格子位置，用一个长度为 2 的数组&nbsp;<code>[x, y]</code>&nbsp;表示。</li>
	<li><code>String getDir()</code>&nbsp;返回当前机器人的朝向，为&nbsp;<code>"North"</code>&nbsp;，<code>"East"</code>&nbsp;，<code>"South"</code>&nbsp;或者&nbsp;<code>"West"</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example-1" src="./images/example-1.png" style="width: 498px; height: 268px;" /></p>

<pre>
<strong>输入：</strong>
["Robot", "step", "step", "getPos", "getDir", "step", "step", "step", "getPos", "getDir"]
[[6, 3], [2], [2], [], [], [2], [1], [4], [], []]
<strong>输出：</strong>
[null, null, null, [4, 0], "East", null, null, null, [1, 2], "West"]

<strong>解释：</strong>
Robot robot = new Robot(6, 3); // 初始化网格图，机器人在 (0, 0) ，朝东。
robot.step(2);  // 机器人朝东移动 2 步，到达 (2, 0) ，并朝东。
robot.step(2);  // 机器人朝东移动 2 步，到达 (4, 0) ，并朝东。
robot.getPos(); // 返回 [4, 0]
robot.getDir(); // 返回 "East"
robot.step(2);  // 朝东移动 1 步到达 (5, 0) ，并朝东。
                // 下一步继续往东移动将出界，所以逆时针转变方向朝北。
                // 然后，往北移动 1 步到达 (5, 1) ，并朝北。
robot.step(1);  // 朝北移动 1 步到达 (5, 2) ，并朝 <strong>北</strong> （不是朝西）。
robot.step(4);  // 下一步继续往北移动将出界，所以逆时针转变方向朝西。
                // 然后，移动 4 步到 (1, 2) ，并朝西。
robot.getPos(); // 返回 [1, 2]
robot.getDir(); // 返回 "West"

</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= width, height &lt;= 100</code></li>
	<li><code>1 &lt;= num &lt;= 10<sup>5</sup></code></li>
	<li><code>step</code> ，<code>getPos</code>&nbsp;和&nbsp;<code>getDir</code>&nbsp;<strong>总共&nbsp;</strong>调用次数不超过&nbsp;<code>10<sup>4</sup></code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> `step` 可达 $10^5$ 且调用多次，逐步走格子会超时。机器人只沿矩形边界循环，周长 $p=2(w+h-2)$。位置对 $p$ 取模后落在四条边上。
>
> 按累计步数分段还原坐标与朝向。未移动时朝东；回到原点且已移动过则朝南，与「刚走完最后一条边」一致。

我们记 $mx = \textit{width} - 1$ 和 $my = \textit{height} - 1$，则机器人的运动轨迹是一个以 $(0, 0)$ 为左下角，而 $(mx, my)$ 为右上角的矩形的边界。我们可以将机器人的运动轨迹分为四段：

1. 从 $(0, 0)$ 沿着 $x$ 轴正方向运动到 $(mx, 0)$，此时机器人的朝向为 "East"。
2. 从 $(mx, 0)$ 沿着 $y$ 轴正方向运动到 $(mx, my)$，此时机器人的朝向为 "North"。
3. 从 $(mx, my)$ 沿着 $x$ 轴负方向运动到 $(0, my)$，此时机器人的朝向为 "West"。
4. 从 $(0, my)$ 沿着 $y$ 轴负方向运动到 $(0, 0)$，此时机器人的朝向为 "South"。

因此，我们可以将机器人的运动轨迹看作是一个长度为 $p = 2 \cdot mx + 2 \cdot my$ 的循环。对于每次调用 `step(num)`，我们可以将机器人的当前位置加上 `num`，然后对 $p$ 取模，得到机器人的新位置。根据机器人的新位置，我们可以判断出机器人的朝向和坐标。

注意，如果机器人没有移动过，那么它的朝向应该是 "East"。如果机器人移动过，且位置为 $(0, 0)$，则机器人的朝向应该是 "South"。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> `num` and the call count are large, so stepping cell by cell is too slow. The robot loops the rectangle boundary of length $p=2(w+h-2)$. Position modulo $p$ falls on one of four sides.
>
> Map the distance to coordinates and facing. Before any move face East; after moving, the origin faces South (end of the last edge).

Let $mx = \textit{width} - 1$ and $my = \textit{height} - 1$. The robot's trajectory forms the boundary of a rectangle with $(0, 0)$ as the bottom-left corner and $(mx, my)$ as the top-right corner. We can divide the robot's trajectory into four segments:

1. From $(0, 0)$ moving along the positive $x$-axis to $(mx, 0)$, where the robot faces "East".
2. From $(mx, 0)$ moving along the positive $y$-axis to $(mx, my)$, where the robot faces "North".
3. From $(mx, my)$ moving along the negative $x$-axis to $(0, my)$, where the robot faces "West".
4. From $(0, my)$ moving along the negative $y$-axis to $(0, 0)$, where the robot faces "South".

Therefore, the robot's trajectory can be viewed as a cycle of length $p = 2 \cdot mx + 2 \cdot my$. For each call to `step(num)`, we add `num` to the robot's current position and take the result modulo $p$ to get the robot's new position. Based on the new position, we can determine the robot's direction and coordinates.

Note that if the robot has never moved, its direction should be "East". If the robot has moved and its position is $(0, 0)$, then its direction should be "South".

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化矩形宽高, 计算边界周长 p"]) --> A{"调用操作方法"}
    A -->|"step(num)"| B(["置 moved = true, 更新 cur = (cur + num) mod p"])
    A -->|"getPos"| C(["按 cur 所在四段边界算出坐标 (x, y)"])
    A -->|"getDir"| D{"cur == 0 且 moved?"}
    D -->|"是"| E(["返回 South"])
    D -->|"否"| F(["按 cur 所在边返回 East/North/West/South"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2069 Walking Robot Simulation II.js](./2069%20Walking%20Robot%20Simulation%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/walking-robot-simulation-ii/description/
 */

/**
 * @param {number} width
 * @param {number} height
 */
class Robot {
    mx;
    my;
    p;
    cur;
    moved;
    constructor(width, height){
        this.mx = width - 1;
        this.my = height - 1;
        this.p = 2 * this.mx + 2 * this.my;
        this.cur = 0;
        this.moved = false;
    }
    step(num) {
        this.moved = true;
        this.cur = (this.cur + num) % this.p;
    }
    getPos() {
        const d = this.cur;
        const mx = this.mx, my = this.my;
        if (0 <= d && d <= mx) {
            return [
                d,
                0
            ];
        }
        if (mx < d && d <= mx + my) {
            return [
                mx,
                d - mx
            ];
        }
        if (mx + my < d && d <= 2 * mx + my) {
            return [
                mx - (d - (mx + my)),
                my
            ];
        }
        return [
            0,
            my - (d - (2 * mx + my))
        ];
    }
    getDir() {
        const d = this.cur;
        const mx = this.mx, my = this.my;
        if (!this.moved) {
            return 'East';
        }
        if (1 <= d && d <= mx) {
            return 'East';
        } else if (mx < d && d <= mx + my) {
            return 'North';
        } else if (mx + my < d && d <= 2 * mx + my) {
            return 'West';
        }
        return 'South';
    }
}
```

### Go

> 源码：[2069 Walking Robot Simulation II.go](./2069%20Walking%20Robot%20Simulation%20II.go)

```go
// @desc see:https://leetcode.com/problems/walking-robot-simulation-ii/description/

type Robot struct {
	mx, my, p, cur int
	moved          bool
}

func Constructor(width int, height int) Robot {
	mx := width - 1
	my := height - 1
	return Robot{
		mx:    mx,
		my:    my,
		p:     2*mx + 2*my,
		cur:   0,
		moved: false,
	}
}

func (this *Robot) Step(num int) {
	this.moved = true
	this.cur = (this.cur + num) % this.p
}

func (this *Robot) GetPos() []int {
	d := this.cur
	mx, my := this.mx, this.my

	if 0 <= d && d <= mx {
		return []int{d, 0}
	}
	if mx < d && d <= mx+my {
		return []int{mx, d - mx}
	}
	if mx+my < d && d <= 2*mx+my {
		return []int{mx - (d - (mx + my)), my}
	}
	return []int{0, my - (d - (2*mx + my))}
}

func (this *Robot) GetDir() string {
	d := this.cur
	mx, my := this.mx, this.my

	if !this.moved {
		return "East"
	}
	if 1 <= d && d <= mx {
		return "East"
	} else if mx < d && d <= mx+my {
		return "North"
	} else if mx+my < d && d <= 2*mx+my {
		return "West"
	}
	return "South"
}

/**
 * Your Robot object will be instantiated and called as such:
 * obj := Constructor(width, height);
 * obj.Step(num);
 * param_2 := obj.GetPos();
 * param_3 := obj.GetDir();
 */
```

### Rust

> 源码：[2069 Walking Robot Simulation II.rs](./2069%20Walking%20Robot%20Simulation%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/walking-robot-simulation-ii/description/

use std::num::{NonZeroU16, NonZeroU32};

pub struct Robot {
    width_minus_1: u16,
    cycle_length: NonZeroU16,
    steps: u16,
}

impl Robot {
    fn new(width: i32, height: i32) -> Self {
        let width_minus_1 = width as u16 - 1;
        let cycle_length = NonZeroU16::new((width as u16 + height as u16) * 2 - 4).unwrap();

        Self {
            width_minus_1,
            cycle_length,
            steps: 0x_8000,
        }
    }

    fn step(&mut self, num: i32) {
        let num = num.cast_unsigned();
        let steps = u32::from(self.steps & 0x_7fff);

        self.steps = ((steps + num) % NonZeroU32::from(self.cycle_length)) as _;
    }

    fn get_pos(&self) -> Vec<i32> {
        let steps = self.steps & 0x_7fff;
        let half_cycle = self.cycle_length.get() / 2;

        #[expect(clippy::option_if_let_else, reason = "optimal")]
        let (x, y) = if let Some(second_half) = steps.checked_sub(half_cycle) {
            if let Some(x) = self.width_minus_1.checked_sub(second_half) {
                (x, half_cycle - self.width_minus_1)
            } else {
                (0, half_cycle - second_half)
            }
        } else if let Some(y) = steps.checked_sub(self.width_minus_1) {
            (self.width_minus_1, y)
        } else {
            (steps, 0)
        };

        vec![i32::from(x), i32::from(y)]
    }

    fn get_dir(&self) -> String {
        let direction = if self.steps < 0x_8000 {
            if self.steps == 0 {
                "South"
            } else {
                let steps = self.steps - 1;
                let half_cycle = self.cycle_length.get() / 2;

                #[expect(clippy::option_if_let_else, reason = "optimal")]
                if let Some(second_half) = steps.checked_sub(half_cycle) {
                    if second_half < self.width_minus_1 {
                        "West"
                    } else {
                        "South"
                    }
                } else if steps < self.width_minus_1 {
                    "East"
                } else {
                    "North"
                }
            }
        } else {
            "East"
        };

        direction.to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2069](https://leetcode.cn/problems/walking-robot-simulation-ii/description/) · [LeetCode #2069](https://leetcode.com/problems/walking-robot-simulation-ii/description/)。

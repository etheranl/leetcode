# [1776. 车队 II (Car Fleet II)](https://leetcode.cn/problems/car-fleet-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`数学`、`单调栈`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/car-fleet-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/car-fleet-ii/description/) | 源码：[JavaScript](./1776%20Car%20Fleet%20II.js) · [Go](./1776%20Car%20Fleet%20II.go) · [Rust](./1776%20Car%20Fleet%20II.rs)

## 题目描述

<p>在一条单车道上有 <code>n</code> 辆车，它们朝着同样的方向行驶。给你一个长度为 <code>n</code> 的数组 <code>cars</code> ，其中 <code>cars[i] = [position<sub>i</sub>, speed<sub>i</sub>]</code> ，它表示：</p>

<ul>
	<li><code>position<sub>i</sub></code> 是第 <code>i</code> 辆车和道路起点之间的距离（单位：米）。题目保证 <code>position<sub>i</sub> < position<sub>i+1</sub></code><sub> </sub>。</li>
	<li><code>speed<sub>i</sub></code> 是第 <code>i</code> 辆车的初始速度（单位：米/秒）。</li>
</ul>

<p>简单起见，所有车子可以视为在数轴上移动的点。当两辆车占据同一个位置时，我们称它们相遇了。一旦两辆车相遇，它们会合并成一个车队，这个车队里的车有着同样的位置和相同的速度，速度为这个车队里 <strong>最慢</strong> 一辆车的速度。</p>

<p>请你返回一个数组 <code>answer</code> ，其中 <code>answer[i]</code> 是第 <code>i</code> 辆车与下一辆车相遇的时间（单位：秒），如果这辆车不会与下一辆车相遇，则 <code>answer[i]</code> 为 <code>-1</code> 。答案精度误差需在 <code>10<sup>-5</sup></code> 以内。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>cars = [[1,2],[2,1],[4,3],[7,2]]
<b>输出：</b>[1.00000,-1.00000,3.00000,-1.00000]
<b>解释：</b>经过恰好 1 秒以后，第一辆车会与第二辆车相遇，并形成一个 1 m/s 的车队。经过恰好 3 秒以后，第三辆车会与第四辆车相遇，并形成一个 2 m/s 的车队。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>cars = [[3,4],[5,4],[6,3],[9,1]]
<b>输出：</b>[2.00000,1.00000,1.50000,-1.00000]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= cars.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= position<sub>i</sub>, speed<sub>i</sub> <= 10<sup>6</sup></code></li>
	<li><code>position<sub>i</sub> < position<sub>i+1</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 车向右开，追上右车后并入更慢的车队。一辆车与谁相撞只取决于它右边的车。 $n$ 较大，需线性结构。
>
> 从右往左维护「右边尚未被更慢车消化」的候选栈。栈顶比当前车慢才可能被追上；若相撞时刻晚于栈顶自己再相撞的时刻，则栈顶会先消失，应弹出。
>
> 弹出后若栈空则永不追及，否则记录与栈顶的相撞时刻并把当前车入栈。

由于每一辆车最终追上其右边第一辆车的时间与其左边的车没有关系，因此，我们可以从右往左遍历，计算每辆车与其右边第一辆车相遇的时间。

具体地，我们维护一个栈，栈中存放的是车辆的编号，栈顶元素表示当前最慢的车辆编号，栈底元素表示当前最快的车辆编号。

当我们遍历到第 $i$ 辆车时，如果第 $i$ 辆车的速度大于栈顶元素对应的车辆 $j$ 的速度，此时我们计算两车相遇的时间，记为 $t$。如果车辆 $j$ 与右边车辆不会相遇，或者 $t$ 小于等于 $j$ 与右辆车相遇的时间，说明车辆 $i$ 可以在 $t$ 时间追上车辆 $j$，更新答案。否则，说明车辆 $i$ 不会与车辆 $j$ 相遇，我们将车辆 $j$ 出栈，继续判断车辆 $i$ 与栈顶元素对应的车辆相遇的时间。如果栈为空，说明车辆 $i$ 不会与任何车辆相遇，更新答案为 $-1$。最后，将车辆 $i$ 入栈。

遍历完所有车辆后，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为车辆数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cars drive right and join a slower fleet on collision. Who a car hits depends only on cars to its right. $n$ is large, so we need a linear structure.
>
> Walk right to left with a stack of candidates not yet absorbed by a still-slower car. The top can be caught only if it is slower; if the meeting time is after the top's own collision, that car vanishes first and is popped.
>
> An empty stack means no collision; otherwise record the time with the new top and push the current car.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入车辆位置与速度数组 cars"]) --> A["初始化空栈 stack 与结果数组 res 全 -1"]
    A --> B["从右向左遍历第 i 辆车"]
    B --> C{"栈非空?"}
    C -->|"是"| D{"栈顶车 j 更慢且在 j 消失前撞上?"}
    D -->|"否"| E["弹出已消失或更快的栈顶 j"]
    E --> C
    D -->|"是"| F["记录 res[i] 为 i 与 j 相撞时间"]
    C -->|"否"| G["当前车 i 入栈 stack"]
    F --> G
    G --> Z(["遍历结束返回 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1776 Car Fleet II.js](./1776%20Car%20Fleet%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/car-fleet-ii/description/
 */

/**
 * @param {number[][]} cars
 * @return {number[]}
 */
var getCollisionTimes = function(cars) {
  const n = cars.length;
  const stack = [];
  const collisionTimes = Array(n).fill(-1);

  for (let i = n - 1; i >= 0; i--) {
    const [pos, speed] = cars[i];

    while (stack.length > 0) {
      const j = stack[stack.length - 1];
      const [nextPos, nextSpeed] = cars[j];

      if (speed <= nextSpeed || (collisionTimes[j] > 0
          && (nextPos - pos) / (speed - nextSpeed) >= collisionTimes[j])) {
        stack.pop();
      } else {
        break;
      }
    }

    if (stack.length > 0) {
      const j = stack[stack.length - 1];
      const [nextPos, nextSpeed] = cars[j];
      collisionTimes[i] = (nextPos - pos) / (speed - nextSpeed);
    }

    stack.push(i);
  }

  return collisionTimes;
};
```

### Go

> 源码：[1776 Car Fleet II.go](./1776%20Car%20Fleet%20II.go)

```go
// @desc see:https://leetcode.com/problems/car-fleet-ii/description/

func getCollisionTimes(cars [][]int) []float64 {
	n := len(cars)
	ans := make([]float64, n)
	for i := range ans {
		ans[i] = -1.0
	}
	stk := []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 {
			j := stk[len(stk)-1]
			if cars[i][1] > cars[j][1] {
				t := float64(cars[j][0]-cars[i][0]) / float64(cars[i][1]-cars[j][1])
				if ans[j] < 0 || t <= ans[j] {
					ans[i] = t
					break
				}
			}
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, i)
	}
	return ans
}
```

### Rust

> 源码：[1776 Car Fleet II.rs](./1776%20Car%20Fleet%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/car-fleet-ii/description/

// See <https://leetcode.com/problems/car-fleet-ii/discuss/1085987/JavaC%2B%2BPython-O(n)-Stack-Solution>.

impl Solution {
    pub fn get_collision_times(cars: Vec<Vec<i32>>) -> Vec<f64> {
        let mut result = vec![-1.0; cars.len()];
        let mut stack = Vec::<(u32, u32, u32, u32)>::new();

        for (target, car) in result.iter_mut().zip(cars).rev() {
            let [position, speed] = car.try_into().ok().unwrap();
            let (position, speed) = (position.cast_unsigned(), speed.cast_unsigned());

            let (distance, speed_diff) = loop {
                if let Some(&(right_position, right_speed, numerator, denominator)) = stack.last() {
                    if speed > right_speed {
                        let distance = right_position - position;
                        let speed_diff = speed - right_speed;

                        if u64::from(distance) * u64::from(denominator) < u64::from(numerator) * u64::from(speed_diff) {
                            *target = f64::from(distance) / f64::from(speed_diff);

                            break (distance, speed_diff);
                        }
                    }

                    stack.pop();
                } else {
                    break (u32::MAX, 0);
                }
            };

            stack.push((position, speed, distance, speed_diff));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1776](https://leetcode.cn/problems/car-fleet-ii/description/) · [LeetCode #1776](https://leetcode.com/problems/car-fleet-ii/description/)。

# [735. 小行星碰撞 (Asteroid Collision)](https://leetcode.cn/problems/asteroid-collision/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/asteroid-collision/description/) · [LeetCode 英文题面](https://leetcode.com/problems/asteroid-collision/description/) | 源码：[JavaScript](./735%20Asteroid%20Collision.js) · [Go](./735%20Asteroid%20Collision.go) · [Rust](./735%20Asteroid%20Collision.rs)

## 题目描述

<p>给定一个整数数组 <code>asteroids</code>，表示在同一行的小行星。数组中小行星的索引表示它们在空间中的相对位置。</p>

<p>对于数组中的每一个元素，其绝对值表示小行星的大小，正负表示小行星的移动方向（正表示向右移动，负表示向左移动）。每一颗小行星以相同的速度移动。</p>

<p>找出碰撞后剩下的所有小行星。碰撞规则：两个小行星相互碰撞，较小的小行星会爆炸。如果两颗小行星大小相同，则两颗小行星都会爆炸。两颗移动方向相同的小行星，永远不会发生碰撞。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>asteroids = [5,10,-5]
<strong>输出：</strong>[5,10]
<b>解释：</b>10 和 -5 碰撞后只剩下 10 。 5 和 10 永远不会发生碰撞。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>asteroids = [8,-8]
<strong>输出：</strong>[]
<b>解释：</b>8 和 -8 碰撞后，两者都发生爆炸。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>asteroids = [10,2,-5]
<strong>输出：</strong>[10]
<b>解释：</b>2 和 -5 发生碰撞后剩下 -5 。10 和 -5 发生碰撞后剩下 10 。</pre>

<p><strong class="example">示例 4：</strong></p>

<pre>
<b>输入：</b>asteroids = [3,5,-6,2,-1,4]
<b>输出：</b>[-6,2,4]
<b>解释：</b>小行星 -6 使小行星 3 和 5 爆炸，然后继续向左移动。在另一边，小行星 2 摧毁了小行星 -1。由于 2 和 4 都向右移动，它们永远不会相撞。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= asteroids.length&nbsp;&lt;= 10<sup>4</sup></code></li>
	<li><code>-1000 &lt;= asteroids[i] &lt;= 1000</code></li>
	<li><code>asteroids[i] != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 行星只在「右行遇到左行」时相撞，同向或相离都不会撞。 $n\le 10^4$，模拟每一对碰撞需要按存活序列处理，栈正好保存仍向右、尚未被摧毁的行星。
>
> 正数不会与左侧相撞，直接入栈。负数则不断与栈顶的正数比质量：栈顶更小则爆炸并继续，相等则双方消失，栈顶更大则当前行星消失。
>
> 从左到右扫一遍，每个行星至多入栈出栈一次，时间 $O(n)$。

我们从左到右遍历每个小行星 $x$，由于每个小行星可能与之前的多个小行星发生碰撞，考虑用栈来存储。

- 对于当前小行星，如果 $x \gt 0$，那么它一定不会跟前面的小行星发生碰撞，我们可以直接将 $x$ 入栈。
- 否则，如果栈不为空并且栈顶元素大于 $0$，且栈顶元素小于 $-x$，那么栈顶元素对应的小行星会发生爆炸，我们循环将栈顶元素出栈，直到不满足条件。此时如果栈顶元素等于 $-x$，那么两个小行星会发生爆炸，只需要将栈顶元素出栈即可；如果栈为空，或者栈顶元素小于 $0$，那么当前小行星不会发生碰撞，我们将 $x$ 入栈。

最后我们返回栈中的元素即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{asteroids}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Collisions happen only when a right-moving rock meets a left-moving one. $n\le 10^4$. A stack holds the still-alive prefix, which is the natural surviving sequence.
>
> A positive rock cannot hit anything to its left, so it is pushed. A negative one fights the positive top: smaller tops explode, equal tops both vanish, a larger top destroys the new rock.
>
> Each rock is pushed and popped at most once, so the scan is $O(n)$.

We traverse each asteroid $x$ from left to right. Since each asteroid may collide with multiple asteroids before it, we consider using a stack to store.

- For the current asteroid, if $x>0$, it will definitely not collide with the previous asteroid, and we can directly push $x$ into the stack.
- Otherwise, if the stack is not empty and the top element of the stack is greater than $0$, and the top element of the stack is less than $-x$, then the top element of the stack corresponds to the asteroid will explode, we loop to the top element of the stack Pop out until the condition is not satisfied. At this time, if the top element of the stack is equal to $-x$, then the two asteroids will explode, and we only need to pop the top element of the stack; if the stack is empty, or the top element of the stack is less than $0$, then the current asteroid will not collide, we will push $x$ into the stack.

Finally, we return the elements in the stack as the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{asteroids}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小行星数组 asteroids"]) --> A["遍历每个小行星 x"]
    A --> B{"x 大于 0?"}
    B -->|"是"| C["向右飞行直接入栈"]
    B -->|"否"| D["循环弹出质量小于 -x 的向右栈顶"]
    D --> E{"栈顶等于 -x?"}
    E -->|"是"| F["质量相等同时爆炸并弹出栈顶"]
    E -->|"否"| G["栈空或栈顶向左则 x 入栈存活"]
    C --> Z(["遍历结束返回栈中剩余行星"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[735 Asteroid Collision.js](./735%20Asteroid%20Collision.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/asteroid-collision/description/
 */

/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
function asteroidCollision(asteroids) {
    const stk = [];
    for (const x of asteroids){
        if (x > 0) {
            stk.push(x);
        } else {
            while(stk.length && stk.at(-1) > 0 && stk.at(-1) < -x){
                stk.pop();
            }
            if (stk.length && stk.at(-1) === -x) {
                stk.pop();
            } else if (!stk.length || stk.at(-1) < 0) {
                stk.push(x);
            }
        }
    }
    return stk;
}
```

### Go

> 源码：[735 Asteroid Collision.go](./735%20Asteroid%20Collision.go)

```go
// @desc see:https://leetcode.com/problems/asteroid-collision/description/

func asteroidCollision(asteroids []int) (stk []int) {
	for _, x := range asteroids {
		if x > 0 {
			stk = append(stk, x)
		} else {
			for len(stk) > 0 && stk[len(stk)-1] > 0 && stk[len(stk)-1] < -x {
				stk = stk[:len(stk)-1]
			}
			if len(stk) > 0 && stk[len(stk)-1] == -x {
				stk = stk[:len(stk)-1]
			} else if len(stk) == 0 || stk[len(stk)-1] < 0 {
				stk = append(stk, x)
			}
		}
	}
	return
}
```

### Rust

> 源码：[735 Asteroid Collision.rs](./735%20Asteroid%20Collision.rs)

```rust
// @desc see:https://leetcode.com/problems/asteroid-collision/description/

impl Solution {
    #[allow(dead_code)]
    pub fn asteroid_collision(asteroids: Vec<i32>) -> Vec<i32> {
        let mut stk = Vec::new();
        for &x in &asteroids {
            if x > 0 {
                stk.push(x);
            } else {
                while !stk.is_empty() && *stk.last().unwrap() > 0 && *stk.last().unwrap() < -x {
                    stk.pop();
                }
                if !stk.is_empty() && *stk.last().unwrap() == -x {
                    stk.pop();
                } else if stk.is_empty() || *stk.last().unwrap() < 0 {
                    stk.push(x);
                }
            }
        }
        stk
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #735](https://leetcode.cn/problems/asteroid-collision/description/) · [LeetCode #735](https://leetcode.com/problems/asteroid-collision/description/)。

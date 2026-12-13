# [2582. 递枕头 (Pass the Pillow)](https://leetcode.cn/problems/pass-the-pillow/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/pass-the-pillow/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pass-the-pillow/description/) | 源码：[JavaScript](./2582%20Pass%20the%20Pillow.js) · [Go](./2582%20Pass%20the%20Pillow.go) · [Rust](./2582%20Pass%20the%20Pillow.rs)

## 题目描述

<p><code>n</code> 个人站成一排，按从 <code>1</code> 到 <code>n</code> 编号。最初，排在队首的第一个人拿着一个枕头。每秒钟，拿着枕头的人会将枕头传递给队伍中的下一个人。一旦枕头到达队首或队尾，传递方向就会改变，队伍会继续沿相反方向传递枕头。</p>

<ul>
	<li>例如，当枕头到达第 <code>n</code> 个人时，TA 会将枕头传递给第 <code>n - 1</code> 个人，然后传递给第 <code>n - 2</code> 个人，依此类推。</li>
</ul>

<p>给你两个正整数 <code>n</code> 和 <code>time</code> ，返回 <code>time</code> 秒后拿着枕头的人的编号。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 4, time = 5
<strong>输出：</strong>2
<strong>解释：</strong>队伍中枕头的传递情况为：1 -&gt; 2 -&gt; 3 -&gt; 4 -&gt; 3 -&gt; 2 。
5 秒后，枕头传递到第 2 个人手中。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, time = 2
<strong>输出：</strong>3
<strong>解释：</strong>队伍中枕头的传递情况为：1 -&gt; 2 -&gt; 3 。
2 秒后，枕头传递到第 3 个人手中。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= time &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><b>注意：</b>本题与 <a href="https://leetcode.cn/problems/find-the-child-who-has-the-ball-after-k-seconds/">3178.找出 K 秒后拿着球的孩子</a>&nbsp;一致。</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 枕头在 $1..n$ 上来回传递， $\textit{time}$ 秒后落在谁手里。 $\textit{time}\le 1000$，按秒模拟方向翻转即可。

我们可以模拟枕头传递的过程，每次传递枕头时，如果枕头到达队首或队尾，传递方向就会改变，队伍会继续沿相反方向传递枕头。

时间复杂度 $O(\textit{time})$，空间复杂度 $O(1)$。其中 $\textit{time}$ 为给定的时间。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A pillow walks back and forth on $1..n$; we want the holder after $\textit{time}$ seconds. $\textit{time}\le 1000$, so flipping direction each second is enough.

We can simulate the process of passing the pillow, and each time the pillow is passed, if the pillow reaches the front or the end of the queue, the direction of the pillow will change, and the queue will continue to pass the pillow along the opposite direction.

The time complexity is $O(\textit{time})$, and the space complexity is $O(1)$, where $\textit{time}$ is the given time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n 与传递秒数 time"]) --> A["初始化持枕头位置 ans=1，传递方向 k=1"]
    A --> B{"剩余时间 time 大于 0?"}
    B -->|"是"| C["位置移动 ans += k，时间 time 减 1"]
    C --> D{"是否到达队首 1 或队尾 n?"}
    D -->|"是"| E["方向反向：k = -k"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回最终持有枕头的人编号 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2582 Pass the Pillow.js](./2582%20Pass%20the%20Pillow.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pass-the-pillow/description/
 */

/**
 * @param {number} n
 * @param {number} time
 * @return {number}
 */
function passThePillow(n, time) {
    let ans = 1, k = 1;
    while(time-- > 0){
        ans += k;
        if (ans === 1 || ans === n) {
            k *= -1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2582 Pass the Pillow.go](./2582%20Pass%20the%20Pillow.go)

```go
// @desc see:https://leetcode.com/problems/pass-the-pillow/description/

func passThePillow(n int, time int) int {
	ans, k := 1, 1
	for ; time > 0; time-- {
		ans += k
		if ans == 1 || ans == n {
			k *= -1
		}
	}
	return ans
}
```

### Rust

> 源码：[2582 Pass the Pillow.rs](./2582%20Pass%20the%20Pillow.rs)

```rust
// @desc see:https://leetcode.com/problems/pass-the-pillow/description/

impl Solution {
    pub fn pass_the_pillow(n: i32, time: i32) -> i32 {
        let mut ans = 1;
        let mut k = 1;

        for i in 1..=time {
            ans += k;

            if ans == 1 || ans == n {
                k *= -1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2582](https://leetcode.cn/problems/pass-the-pillow/description/) · [LeetCode #2582](https://leetcode.com/problems/pass-the-pillow/description/)。

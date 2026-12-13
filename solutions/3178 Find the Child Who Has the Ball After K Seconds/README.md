# [3178. 找出 K 秒后拿着球的孩子 (Find the Child Who Has the Ball After K Seconds)](https://leetcode.cn/problems/find-the-child-who-has-the-ball-after-k-seconds/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-child-who-has-the-ball-after-k-seconds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/) | 源码：[JavaScript](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.js) · [Go](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.go) · [Rust](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.rs)

## 题目描述

<p>给你两个 <strong>正整数 </strong><code>n</code> 和 <code>k</code>。有 <code>n</code> 个编号从 <code>0</code> 到 <code>n - 1</code> 的孩子按顺序从左到右站成一队。</p>

<p>最初，编号为 0 的孩子拿着一个球，并且向右传球。每过一秒，拿着球的孩子就会将球传给他旁边的孩子。一旦球到达队列的 <strong>任一端 </strong>，即编号为 0 的孩子或编号为 <code>n - 1</code> 的孩子处，传球方向就会<strong> 反转 </strong>。</p>

<p>返回 <code>k</code> 秒后接到球的孩子的编号。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, k = 5</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>经过的时间</th>
			<th>孩子队列</th>
		</tr>
		<tr>
			<td><code>0</code></td>
			<td><code>[<u>0</u>, 1, 2]</code></td>
		</tr>
		<tr>
			<td><code>1</code></td>
			<td><code>[0, <u>1</u>, 2]</code></td>
		</tr>
		<tr>
			<td><code>2</code></td>
			<td><code>[0, 1, <u>2</u>]</code></td>
		</tr>
		<tr>
			<td><code>3</code></td>
			<td><code>[0, <u>1</u>, 2]</code></td>
		</tr>
		<tr>
			<td><code>4</code></td>
			<td><code>[<u>0</u>, 1, 2]</code></td>
		</tr>
		<tr>
			<td><code>5</code></td>
			<td><code>[0, <u>1</u>, 2]</code></td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5, k = 6</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>经过的时间</th>
			<th>孩子队列</th>
		</tr>
		<tr>
			<td><code>0</code></td>
			<td><code>[<u>0</u>, 1, 2, 3, 4]</code></td>
		</tr>
		<tr>
			<td><code>1</code></td>
			<td><code>[0, <u>1</u>, 2, 3, 4]</code></td>
		</tr>
		<tr>
			<td><code>2</code></td>
			<td><code>[0, 1, <u>2</u>, 3, 4]</code></td>
		</tr>
		<tr>
			<td><code>3</code></td>
			<td><code>[0, 1, 2, <u>3</u>, 4]</code></td>
		</tr>
		<tr>
			<td><code>4</code></td>
			<td><code>[0, 1, 2, 3, <u>4</u>]</code></td>
		</tr>
		<tr>
			<td><code>5</code></td>
			<td><code>[0, 1, 2, <u>3</u>, 4]</code></td>
		</tr>
		<tr>
			<td><code>6</code></td>
			<td><code>[0, 1, <u>2</u>, 3, 4]</code></td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 4, k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>经过的时间</th>
			<th>孩子队列</th>
		</tr>
		<tr>
			<td><code>0</code></td>
			<td><code>[<u>0</u>, 1, 2, 3]</code></td>
		</tr>
		<tr>
			<td><code>1</code></td>
			<td><code>[0, <u>1</u>, 2, 3]</code></td>
		</tr>
		<tr>
			<td><code>2</code></td>
			<td><code>[0, 1, <u>2</u>, 3]</code></td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>此问题与 <a href="https://leetcode.cn/problems/pass-the-pillow/">2582. 递枕头</a>&nbsp;一致。</p>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 球在 $0..n-1$ 上来回传，每秒走一步。模拟 $k$ 秒在 $k$ 很大时线性过慢。
>
> 一个来回是 $2(n-1)$ 步，半程 $n-1$ 步后折返。 $k$ 对 $n-1$ 取商偶则正向，奇则反向。
>
> 令 $k,\textit{mod}=\textit{divmod}(k,n-1)$，奇数商返回 $n-\textit{mod}-1$，否则返回 $\textit{mod}$。常数时间。

我们注意到，每一轮有 $n - 1$ 次传递，因此我们可以将 $k$ 对 $n - 1$ 取模，得到 $k$ 在当前轮的传递次数 $\textit{mod}$，然后我们将 $k$ 除以 $n - 1$，得到当前的轮数 $k$。

接下来我们判断当前的轮数 $k$：

- 如果 $k$ 为奇数，那么当前的传递方向是从队尾到队首，因此会传递到编号为 $n - \textit{mod} - 1$ 的人手中；
- 如果 $k$ 为偶数，那么当前的传递方向是从队首到队尾，因此会传递到编号为 $\textit{mod}$ 的人手中。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The ball travels back and forth on $0..n-1$ one step per second. Simulating $k$ seconds is linear in $k$.
>
> A half-trip has $n-1$ steps. The quotient of $k$ by $n-1$ is even on the way right and odd on the way left.
>
> Write $k,\textit{mod}=\textit{divmod}(k,n-1)$ and return $n-\textit{mod}-1$ on an odd quotient, otherwise $\textit{mod}$.

We notice that there are $n - 1$ passes in each round. Therefore, we can take $k$ modulo $n - 1$ to get the number of passes $\textit{mod}$ in the current round. Then we divide $k$ by $n - 1$ to get the current round number $k$.

Next, we judge the current round number $k$:

- If $k$ is odd, then the current passing direction is from the end of the queue to the head, so it will be passed to the person with the number $n - \textit{mod} - 1$.
- If $k$ is even, then the current passing direction is from the head of the queue to the end, so it will be passed to the person with the number $\textit{mod}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入孩子数 n 与秒数 k"]) --> A["计算完整单程次数 q = floor(k / (n - 1))"]
    A --> B["计算剩余步数 mod = k % (n - 1)"]
    B --> C{"q 为奇数?"}
    C -->|"是"| D(["反向折返返回 n - mod - 1"])
    C -->|"否"| E(["正向传递返回 mod"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3178 Find the Child Who Has the Ball After K Seconds.js](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function numberOfChild(n, k) {
    const mod = k % (n - 1);
    k = k / (n - 1) | 0;
    return k % 2 ? n - mod - 1 : mod;
}
```

### Go

> 源码：[3178 Find the Child Who Has the Ball After K Seconds.go](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.go)

```go
// @desc see:https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/

func numberOfChild(n int, k int) int {
	mod := k % (n - 1)
	k /= (n - 1)
	if k%2 == 1 {
		return n - mod - 1
	}
	return mod
}
```

### Rust

> 源码：[3178 Find the Child Who Has the Ball After K Seconds.rs](./3178%20Find%20the%20Child%20Who%20Has%20the%20Ball%20After%20K%20Seconds.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/

use std::num::NonZero;

impl Solution {
    pub fn number_of_child(n: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();

        NonZero::new(2 * n - 2)
            .map_or(0, |cycle| {
                let k = k % cycle;

                if k < n { k } else { cycle.get() - k }
            })
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3178](https://leetcode.cn/problems/find-the-child-who-has-the-ball-after-k-seconds/description/) · [LeetCode #3178](https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/)。

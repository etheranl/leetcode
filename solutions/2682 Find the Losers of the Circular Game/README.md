# [2682. 找出转圈游戏输家 (Find the Losers of the Circular Game)](https://leetcode.cn/problems/find-the-losers-of-the-circular-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-losers-of-the-circular-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/) | 源码：[JavaScript](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.js) · [Go](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.go) · [Rust](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.rs)

## 题目描述

<p><code>n</code> 个朋友在玩游戏。这些朋友坐成一个圈，按 <strong>顺时针方向</strong> 从 <code>1</code> 到 <code>n</code> 编号。准确的说，从第 <code>i</code> 个朋友的位置开始顺时针移动 <code>1</code> 步会到达第 <code>(i + 1)</code> 个朋友的位置（<code>1 &lt;= i &lt; n</code>），而从第 <code>n</code> 个朋友的位置开始顺时针移动 <code>1</code> 步会回到第 <code>1</code> 个朋友的位置。</p>

<p>游戏规则如下：</p>

<p>第 <code>1</code> 个朋友接球。</p>

<ul>
	<li>接着，第 <code>1</code> 个朋友将球传给距离他顺时针方向 <code>k</code> 步的朋友。</li>
	<li>然后，接球的朋友应该把球传给距离他顺时针方向 <code>2 * k</code> 步的朋友。</li>
	<li>接着，接球的朋友应该把球传给距离他顺时针方向 <code>3 * k</code> 步的朋友，以此类推。</li>
</ul>

<p>换句话说，在第 <code>i</code> 轮中持有球的那位朋友需要将球传递给距离他顺时针方向 <code>i * k</code> 步的朋友。</p>

<p>当某个朋友第 2 次接到球时，游戏结束。</p>

<p>在整场游戏中没有接到过球的朋友是 <strong>输家</strong> 。</p>

<p>给你参与游戏的朋友数量 <code>n</code> 和一个整数 <code>k</code> ，请按升序排列返回包含所有输家编号的数组 <code>answer</code> 作为答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5, k = 2
<strong>输出：</strong>[4,5]
<strong>解释：</strong>以下为游戏进行情况：
1）第 1 个朋友接球，第 1 个朋友将球传给距离他顺时针方向 2 步的玩家 —— 第 3 个朋友。
2）第 3 个朋友将球传给距离他顺时针方向 4 步的玩家 —— 第 2 个朋友。
3）第 2 个朋友将球传给距离他顺时针方向 6 步的玩家 —— 第 3 个朋友。
4）第 3 个朋友接到两次球，游戏结束。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 4
<strong>输出：</strong>[2,3,4]
<strong>解释：</strong>以下为游戏进行情况：
1）第 1 个朋友接球，第 1 个朋友将球传给距离他顺时针方向 4 步的玩家 —— 第 1 个朋友。
2）第 1 个朋友接到两次球，游戏结束。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按步长 $p k$ 在环上传球，直至某人第二次接到。 $n \le 50$，模拟到重复即可。访问数组标记接过球的人，循环结束时未标记者即输家，编号改回 $1$ 起。

我们用一个数组 `vis` 记录每个朋友是否接到过球，初始时所有朋友都没有接到过球。然后我们按照题目描述的规则模拟游戏的过程，直到某个朋友第二次接到球为止。

在模拟过程中，我们用两个变量 $i$ 和 $p$ 分别表示当前持球的朋友编号和当前传球的步长。初始时 $i=0,p=1$，表示第一个朋友接到球。每次传球时，我们将 $i$ 更新为 $(i+p \times k) \bmod n$，表示下一个接球的朋友编号，然后将 $p$ 更新为 $p+1$，表示下一次传球的步长。当某个朋友第二次接到球时，游戏结束。

最后我们遍历数组 `vis`，将没有接到过球的朋友编号加入答案数组中即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是朋友的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The ball moves $p k$ steps on a circle until someone receives it twice. $n \le 50$ allows direct simulation. A visited array marks recipients; unmarked indices after the loop are the losers, shifted back to $1$-based numbers.

We use an array `vis` to record whether each friend has received the ball, initially, all friends have not received the ball. Then, we simulate the game process according to the rules described in the problem statement until a friend receives the ball for the second time.

In the simulation process, we use two variables $i$ and $p$ to represent the current friend holding the ball and the current passing step length, respectively. Initially, $i=0, p=1$, indicating the first friend receives the ball. Each time the ball is passed, we update $i$ to $(i+p \times k) \bmod n$, representing the next friend's number to receive the ball, and then update $p$ to $p+1$, representing the step length for the next pass. The game ends when a friend receives the ball for the second time.

Finally, we iterate through the array `vis` and add the numbers of friends who have not received the ball to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of friends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n 与步长基数 k"]) --> A["初始化 vis[n] = false，i = 0, p = 1"]
    A --> B{"当前持球人 vis[i] 为 false?"}
    B -->|"是"| C["标记 vis[i] = true，跳转 i = (i + p·k) % n, p++"]
    C --> B
    B -->|"否"| D["遍历 vis 收集所有 false 对应编号 j+1"]
    D --> Z(["返回输家列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2682 Find the Losers of the Circular Game.js](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
function circularGameLosers(n, k) {
    const vis = new Array(n).fill(false);
    const ans = [];
    for(let i = 0, p = 1; !vis[i]; p++){
        vis[i] = true;
        i = (i + p * k) % n;
    }
    for(let i = 0; i < vis.length; i++){
        if (!vis[i]) {
            ans.push(i + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[2682 Find the Losers of the Circular Game.go](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.go)

```go
// @desc see:https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/

func circularGameLosers(n int, k int) (ans []int) {
	vis := make([]bool, n)
	for i, p := 0, 1; !vis[i]; p++ {
		vis[i] = true
		i = (i + p*k) % n
	}
	for i, x := range vis {
		if !x {
			ans = append(ans, i+1)
		}
	}
	return
}
```

### Rust

> 源码：[2682 Find the Losers of the Circular Game.rs](./2682%20Find%20the%20Losers%20of%20the%20Circular%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/

impl Solution {
    pub fn circular_game_losers(n: i32, k: i32) -> Vec<i32> {
        let mut vis: Vec<bool> = vec![false; n as usize];

        let mut i = 0;
        let mut p = 1;
        while !vis[i] {
            vis[i] = true;
            i = (i + p * (k as usize)) % (n as usize);
            p += 1;
        }

        let mut ans = Vec::new();
        for i in 0..vis.len() {
            if !vis[i] {
                ans.push((i + 1) as i32);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2682](https://leetcode.cn/problems/find-the-losers-of-the-circular-game/description/) · [LeetCode #2682](https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/)。

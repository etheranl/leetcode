# [1583. 统计不开心的朋友 (Count Unhappy Friends)](https://leetcode.cn/problems/count-unhappy-friends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-unhappy-friends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-unhappy-friends/description/) | 源码：[JavaScript](./1583%20Count%20Unhappy%20Friends.js) · [Go](./1583%20Count%20Unhappy%20Friends.go) · [Rust](./1583%20Count%20Unhappy%20Friends.rs)

## 题目描述

<p>给你一份 <code>n</code> 位朋友的亲近程度列表，其中 <code>n</code> 总是 <strong>偶数</strong> 。</p>

<p>对每位朋友 <code>i</code>，<code>preferences[i]</code> 包含一份 <strong>按亲近程度从高</strong><strong>到低排列</strong> 的朋友列表。换句话说，排在列表前面的朋友与 <code>i</code> 的亲近程度比排在列表后面的朋友更高。每个列表中的朋友均以 <code>0</code> 到 <code>n-1</code> 之间的整数表示。</p>

<p>所有的朋友被分成几对，配对情况以列表 <code>pairs</code> 给出，其中 <code>pairs[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示 <code>x<sub>i</sub></code> 与 <code>y<sub>i</sub></code> 配对，且 <code>y<sub>i</sub></code> 与 <code>x<sub>i</sub></code> 配对。</p>

<p>但是，这样的配对情况可能会使其中部分朋友感到不开心。在 <code>x</code> 与 <code>y</code> 配对且 <code>u</code> 与 <code>v</code> 配对的情况下，如果同时满足下述两个条件，<code>x</code> 就会不开心：</p>

<ul>
	<li><code>x</code> 与 <code>u</code> 的亲近程度胜过 <code>x</code> 与 <code>y</code>，且</li>
	<li><code>u</code> 与 <code>x</code> 的亲近程度胜过 <code>u</code> 与 <code>v</code></li>
</ul>

<p>返回 <strong>不开心的朋友的数目</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 4, preferences = [[1, 2, 3], [3, 2, 0], [3, 1, 0], [1, 2, 0]], pairs = [[0, 1], [2, 3]]
<strong>输出：</strong>2
<strong>解释：</strong>
朋友 1 不开心，因为：
- <strong>1 与 0 </strong>配对，但 <strong>1 与 3</strong> 的亲近程度比 <strong>1 与 0</strong> 高，且
- <strong>3 与 1</strong> 的亲近程度比 <strong>3 与 2</strong> 高。
朋友 3 不开心，因为：
- 3 与 2 配对，但 <strong>3 与 1</strong> 的亲近程度比 <strong>3 与 2</strong> 高，且
- <strong>1 与 3</strong> 的亲近程度比 <strong>1 与 0</strong> 高。
朋友 0 和 2 都是开心的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, preferences = [[1], [0]], pairs = [[1, 0]]
<strong>输出：</strong>0
<strong>解释：</strong>朋友 0 和 1 都开心。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4, preferences = [[1, 3, 2], [2, 3, 0], [1, 3, 0], [0, 2, 1]], pairs = [[1, 3], [0, 2]]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 500</code></li>
	<li><code>n</code> 是偶数</li>
	<li><code>preferences.length&nbsp;== n</code></li>
	<li><code>preferences[i].length&nbsp;== n - 1</code></li>
	<li><code>0 &lt;= preferences[i][j] &lt;= n - 1</code></li>
	<li><code>preferences[i]</code> 不包含 <code>i</code></li>
	<li><code>preferences[i]</code> 中的所有值都是独一无二的</li>
	<li><code>pairs.length&nbsp;== n/2</code></li>
	<li><code>pairs[i].length&nbsp;== 2</code></li>
	<li><code>x<sub>i</sub> != y<sub>i</sub></code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
	<li>每位朋友都 <strong>恰好</strong> 被包含在一对中</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 配对完成后，若 $x$ 更喜欢 $u$，且 $u$ 也更喜欢 $x$ 而非自己的搭档，则 $x$ 不开心。 $n\le 500$，枚举每个 $x$ 及其更偏好的对象即可。
>
> 预处理亲近度字典与配对表。对每个 $x$，只检查排在搭档 $y$ 之前的 $u$：一旦某个 $u$ 把 $x$ 排在自己的搭档之前， $x$ 便不开心，可立即停止内层循环。

我们用数组 $d$ 记录每个朋友与其它朋友的亲近程度，其中 $d[i][j]$ 表示朋友 $i$ 对 $j$ 的亲近程度（值越小，越亲近），另外，用数组 $p$ 记录每个朋友的配对朋友。

我们枚举每个朋友 $x$，对于 $x$ 的配对朋友 $y$，我们找到 $x$ 对 $y$ 的亲近程度 $d[x][y]$，然后枚举比 $d[x][y]$ 更亲近的其它朋友 $u$，如果存在 $u$ 对 $x$ 的亲近程度 $d[u][x]$ 比 $d[u][y]$ 更高，那么 $x$ 就是不开心的朋友，将结果加一即可。

枚举结束后，即可得到不开心的朋友的数目。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为朋友的数目。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> After pairing, $x$ is unhappy if some $u$ is preferred to $x$'s partner and $u$ also prefers $x$ to $u$'s partner. $n\le 500$, so we may scan each $x$ and those better-liked friends.
>
> Build a closeness map and a partner table. For each $x$, inspect only friends ranked above partner $y$. The first $u$ who ranks $x$ above $u$'s own partner makes $x$ unhappy, and the inner loop can stop.

We use an array $d$ to record the closeness between each pair of friends, where $d[i][j]$ represents the closeness of friend $i$ to friend $j$ (the smaller the value, the closer they are). Additionally, we use an array $p$ to record the paired friend for each friend.

We enumerate each friend $x$. For $x$'s paired friend $y$, we find the closeness $d[x][y]$ of $x$ to $y$. Then, we enumerate other friends $u$ who are closer than $d[x][y]$. If there exists a friend $u$ such that the closeness $d[u][x]$ of $u$ to $x$ is higher than $d[u][y]$, then $x$ is an unhappy friend, and we increment the result by one.

After the enumeration, we obtain the number of unhappy friends.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of friends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偏好矩阵 preferences 与配对 pairs"]) --> A["构建亲近排名表 d[i][j] 与搭档映射 p[x] = y"]
    A --> B["枚举每位朋友 x 及搭档 y = p[x]"]
    B --> C["遍历 x 列表中排在 y 之前的更偏好对象 u"]
    C --> D{"u 也更喜欢 x（d[u][x] 小于 d[u][p[u]]）?"}
    D -->|"是"| E["x 不开心，ans 加 1 并跳出内层循环"]
    D -->|"否"| C
    E -->|"下一个 x"| B
    B -->|"枚举完成"| Z(["返回不开心朋友总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1583 Count Unhappy Friends.js](./1583%20Count%20Unhappy%20Friends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-unhappy-friends/description/
 */

/**
 * @param {number} n
 * @param {number[][]} preferences
 * @param {number[][]} pairs
 * @return {number}
 */
function unhappyFriends(n, preferences, pairs) {
    const d = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n - 1; ++j){
            d[i][preferences[i][j]] = j;
        }
    }
    const p = Array(n).fill(0);
    for (const [x, y] of pairs){
        p[x] = y;
        p[y] = x;
    }
    let ans = 0;
    for(let x = 0; x < n; ++x){
        const y = p[x];
        for(let i = 0; i < d[x][y]; ++i){
            const u = preferences[x][i];
            const v = p[u];
            if (d[u][x] < d[u][v]) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1583 Count Unhappy Friends.go](./1583%20Count%20Unhappy%20Friends.go)

```go
// @desc see:https://leetcode.com/problems/count-unhappy-friends/description/

func unhappyFriends(n int, preferences [][]int, pairs [][]int) (ans int) {
	d := make([][]int, n)
	for i := range d {
		d[i] = make([]int, n)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < n-1; j++ {
			d[i][preferences[i][j]] = j
		}
	}

	p := make([]int, n)
	for _, e := range pairs {
		x, y := e[0], e[1]
		p[x] = y
		p[y] = x
	}

	for x := 0; x < n; x++ {
		y := p[x]
		for i := 0; i < d[x][y]; i++ {
			u := preferences[x][i]
			v := p[u]
			if d[u][x] < d[u][v] {
				ans++
				break
			}
		}
	}

	return
}
```

### Rust

> 源码：[1583 Count Unhappy Friends.rs](./1583%20Count%20Unhappy%20Friends.rs)

```rust
// @desc see:https://leetcode.com/problems/count-unhappy-friends/description/

impl Solution {
    pub fn unhappy_friends(n: i32, preferences: Vec<Vec<i32>>, pairs: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut d = vec![vec![0usize; n]; n];
        for i in 0..n {
            for j in 0..(n - 1) {
                let friend = preferences[i][j] as usize;
                d[i][friend] = j;
            }
        }

        let mut p = vec![0usize; n];
        for e in pairs {
            let x = e[0] as usize;
            let y = e[1] as usize;
            p[x] = y;
            p[y] = x;
        }

        let mut ans = 0;

        for x in 0..n {
            let y = p[x];
            for i in 0..d[x][y] {
                let u = preferences[x][i] as usize;
                let v = p[u];
                if d[u][x] < d[u][v] {
                    ans += 1;
                    break;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1583](https://leetcode.cn/problems/count-unhappy-friends/description/) · [LeetCode #1583](https://leetcode.com/problems/count-unhappy-friends/description/)。

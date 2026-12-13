# [2212. 射箭比赛中的最大得分 (Maximum Points in an Archery Competition)](https://leetcode.cn/problems/maximum-points-in-an-archery-competition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-in-an-archery-competition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-in-an-archery-competition/description/) | 源码：[JavaScript](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.js) · [Go](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.go) · [Rust](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.rs)

## 题目描述

<p>Alice 和 Bob 是一场射箭比赛中的对手。比赛规则如下：</p>

<ol>
	<li>Alice 先射 <code>numArrows</code> 支箭，然后 Bob 也射 <code>numArrows</code> 支箭。</li>
	<li>分数按下述规则计算：
	<ol>
		<li>箭靶有若干整数计分区域，范围从 <code>0</code> 到 <code>11</code> （含 <code>0</code> 和 <code>11</code>）。</li>
		<li>箭靶上每个区域都对应一个得分 <code>k</code>（范围是 <code>0</code> 到 <code>11</code>），Alice 和 Bob 分别在得分 <code>k</code>&nbsp;区域射中&nbsp;<code>a<sub>k</sub></code> 和 <code>b<sub>k</sub></code> 支箭。如果 <code>a<sub>k</sub> &gt;= b<sub>k</sub></code> ，那么 Alice 得 <code>k</code> 分。如果 <code>a<sub>k</sub> &lt; b<sub>k</sub></code> ，则 Bob 得 <code>k</code> 分</li>
		<li>如果 <code>a<sub>k</sub> == b<sub>k</sub> == 0</code> ，那么无人得到 <code>k</code> 分。</li>
	</ol>
	</li>
</ol>

<ul>
	<li>
	<p>例如，Alice 和 Bob 都向计分为 <code>11</code> 的区域射 <code>2</code> 支箭，那么 Alice 得 <code>11</code> 分。如果 Alice 向计分为 <code>11</code> 的区域射 <code>0</code> 支箭，但 Bob 向同一个区域射 <code>2</code> 支箭，那么 Bob 得&nbsp;<code>11</code> 分。</p>
	</li>
</ul>

<p>给你整数 <code>numArrows</code> 和一个长度为 <code>12</code> 的整数数组 <code>aliceArrows</code> ，该数组表示 Alice 射中&nbsp;<code>0</code> 到 <code>11</code> 每个计分区域的箭数量。现在，Bob 想要尽可能 <strong>最大化</strong> 他所能获得的总分。</p>

<p>返回数组 <code>bobArrows</code><em> </em>，该数组表示 Bob 射中&nbsp;<code>0</code> 到 <code>11</code> <strong>每个</strong> 计分区域的箭数量。且 <code>bobArrows</code> 的总和应当等于 <code>numArrows</code> 。</p>

<p>如果存在多种方法都可以使 Bob 获得最大总分，返回其中 <strong>任意一种</strong> 即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1647744752-kQKrXw-image.png" style="width: 600px; height: 120px;" /></p>

<pre>
<strong>输入：</strong>numArrows = 9, aliceArrows = [1,1,0,1,0,0,2,1,0,1,2,0]
<strong>输出：</strong>[0,0,0,0,1,1,0,0,1,2,3,1]
<strong>解释：</strong>上表显示了比赛得分情况。
Bob 获得总分 4 + 5 + 8 + 9 + 10 + 11 = 47 。
可以证明 Bob 无法获得比 47 更高的分数。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1647744785-cMHzaC-image.png" style="width: 600px; height: 117px;" /></p>

<pre>
<strong>输入：</strong>numArrows = 3, aliceArrows = [0,0,1,0,0,0,0,0,0,0,0,2]
<strong>输出：</strong>[0,0,0,0,0,0,0,0,1,1,1,0]
<strong>解释：</strong>上表显示了比赛得分情况。
Bob 获得总分 8 + 9 + 10 = 27 。
可以证明 Bob 无法获得比 27 更高的分数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= numArrows &lt;= 10<sup>5</sup></code></li>
	<li><code>aliceArrows.length == bobArrows.length == 12</code></li>
	<li><code>0 &lt;= aliceArrows[i], bobArrows[i] &lt;= numArrows</code></li>
	<li><code>sum(aliceArrows[i]) == numArrows</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> Bob 要在 $12$ 个环上分配箭，某环得分当且仅当箭数严格多于 Alice。若按每环箭数搜索， $\textit{numArrows}$ 可达 $10^5$，状态过多。环数只有 $12$，真正要决定的是「赢下哪些环」。
>
> 赢下第 $i$ 环恰好需要 $\textit{aliceArrows}[i]+1$ 支箭，得分固定为 $i$。因此用长度为 $12$ 的二进制掩码枚举得分集合，累加所需箭数与得分；箭数不超过限额且得分更优时记下该掩码。
>
> 最后按掩码还原各环箭数，剩余箭全部放入 $0$ 环（该环本不得分）。枚举量 $2^{12}$，可以接受。

由于区域数目只有 $12$ 个，因此我们使用二进制枚举的方式，枚举 $\textit{Bob}$ 在哪些区域得分。用一个变量 $st$ 表示 $\textit{Bob}$ 获得最大得分的方案，而 $mx$ 表示 $\textit{Bob}$ 获得的最大得分。

我们在 $[1, 2^m)$ 的区间内枚举 $\textit{Bob}$ 的得分方案，其中 $m$ 是 $\textit{aliceArrows}$ 的长度。对于每一个方案，我们计算 $\textit{Bob}$ 的得分 $s$ 以及射箭的数量 $\textit{cnt}$。如果 $\textit{cnt} \leq \textit{numArrows}$ 且 $s > mx$，我们就更新 $mx$ 和 $st$。

然后，我们根据 $st$ 计算 $\textit{Bob}$ 的得分方案，如果最后还有剩余的射箭，我们将剩余的射箭分配给第一个区域，即下标为 $0$ 的区域。

时间复杂度 $O(2^m m)$，空间复杂度 $O(1)$。其中 $m$ 是 $\textit{aliceArrows}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> Bob must allocate arrows to $12$ sections and scores a section only with strictly more arrows than Alice. Searching the exact count per section is hopeless: $\textit{numArrows}$ can be $10^5$. Only $12$ sections exist, so the real choice is which sections to win.
>
> Winning section $i$ costs $\textit{aliceArrows}[i]+1$ arrows and yields $i$ points. Enumerate a $12$-bit mask of winning sections, accumulate cost and score, and keep the best feasible mask.
>
> Rebuild the arrow vector from that mask and dump leftover arrows into section $0$. $2^{12}$ masks are cheap.

Since there are only $12$ regions, we use binary enumeration to determine in which regions $\textit{Bob}$ scores. We use a variable $st$ to represent the scheme in which $\textit{Bob}$ obtains the maximum score, and $mx$ to represent the maximum score $\textit{Bob}$ obtains.

We enumerate $\textit{Bob}$'s scoring schemes in the range $[1, 2^m)$, where $m$ is the length of $\textit{aliceArrows}$. For each scheme, we calculate $\textit{Bob}$'s score $s$ and the number of arrows $\textit{cnt}$. If $\textit{cnt} \leq \textit{numArrows}$ and $s > mx$, we update $mx$ and $st$.

Then, we calculate $\textit{Bob}$'s scoring scheme based on $st$. If there are any remaining arrows, we allocate the remaining arrows to the first region, which is the region with index $0$.

The time complexity is $O(2^m m)$, and the space complexity is $O(1)$, where $m$ is the length of $\textit{aliceArrows}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 numArrows 与 aliceArrows"]) --> A["枚举 12 个环的二进制子集掩码 mask"]
    A --> B["累加掩码选中各环所需箭数 aliceArrows[i] + 1 与得分之和"]
    B --> C{"箭数 ≤ numArrows 且得分更优?"}
    C -->|"是"| D["更新最优掩码 st 与最高分 mx"]
    C -->|"否"| A
    D --> A
    A -->|"枚举结束"| E["按最优掩码分配各环箭数，余箭全放 0 环"]
    E --> Z(["返回箭数分配数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2212 Maximum Points in an Archery Competition.js](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-in-an-archery-competition/description/
 */

/**
 * @param {number} numArrows
 * @param {number[]} aliceArrows
 * @return {number[]}
 */
var maximumBobPoints = function (numArrows, aliceArrows) {
    let [st, mx] = [0, 0];
    const m = aliceArrows.length;
    for (let mask = 1; mask < 1 << m; mask++) {
        let [cnt, s] = [0, 0];
        for (let i = 0; i < m; i++) {
            if ((mask >> i) & 1) {
                cnt += aliceArrows[i] + 1;
                s += i;
            }
        }
        if (cnt <= numArrows && s > mx) {
            mx = s;
            st = mask;
        }
    }
    const ans = Array(m).fill(0);
    for (let i = 0; i < m; i++) {
        if ((st >> i) & 1) {
            ans[i] = aliceArrows[i] + 1;
            numArrows -= ans[i];
        }
    }
    ans[0] += numArrows;
    return ans;
};
```

### Go

> 源码：[2212 Maximum Points in an Archery Competition.go](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-in-an-archery-competition/description/

func maximumBobPoints(numArrows int, aliceArrows []int) []int {
	st, mx := 0, 0
	m := len(aliceArrows)
	for mask := 1; mask < 1<<m; mask++ {
		cnt, s := 0, 0
		for i, x := range aliceArrows {
			if mask>>i&1 == 1 {
				s += i
				cnt += x + 1
			}
		}
		if cnt <= numArrows && s > mx {
			mx = s
			st = mask
		}
	}
	ans := make([]int, m)
	for i, x := range aliceArrows {
		if (st>>i)&1 == 1 {
			ans[i] = x + 1
			numArrows -= ans[i]
		}
	}
	ans[0] += numArrows
	return ans
}
```

### Rust

> 源码：[2212 Maximum Points in an Archery Competition.rs](./2212%20Maximum%20Points%20in%20an%20Archery%20Competition.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-in-an-archery-competition/description/

impl Solution {
    pub fn maximum_bob_points(num_arrows: i32, alice_arrows: Vec<i32>) -> Vec<i32> {
        let mut st = 0;
        let mut mx = 0;
        let m = alice_arrows.len();
        for mask in 1..(1 << m) {
            let mut cnt = 0;
            let mut s = 0;
            for i in 0..m {
                if (mask >> i) & 1 == 1 {
                    s += i as i32;
                    cnt += alice_arrows[i] + 1;
                }
            }
            if cnt <= num_arrows && s > mx {
                mx = s;
                st = mask;
            }
        }
        let mut ans = vec![0; m];
        let mut num_arrows = num_arrows;
        for i in 0..m {
            if (st >> i) & 1 == 1 {
                ans[i] = alice_arrows[i] + 1;
                num_arrows -= ans[i];
            }
        }
        ans[0] += num_arrows;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2212](https://leetcode.cn/problems/maximum-points-in-an-archery-competition/description/) · [LeetCode #2212](https://leetcode.com/problems/maximum-points-in-an-archery-competition/description/)。

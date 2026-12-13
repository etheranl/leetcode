# [2107. 分享 K 个糖果后独特口味的数量 (Number of Unique Flavors After Sharing K Candies) 🔒](https://leetcode.cn/problems/number-of-unique-flavors-after-sharing-k-candies/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-flavors-after-sharing-k-candies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/description/) | 源码：[JavaScript](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.js) · [Go](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.go) · [Rust](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.rs)

## 题目描述

<p>您将获得一个 <strong>从0开始的</strong> 整数数组 <code>candies</code> ，其中 <code>candies[i]</code>&nbsp;表示第 <code>i</code> 个糖果的味道。你妈妈想让你和你妹妹分享这些糖果，给她 <code>k</code> 个 <strong>连续 </strong>的糖果，但你想保留尽可能多的糖果口味。<br />
在与妹妹分享后，返回 <strong>最多</strong> 可保留的 <strong>独特</strong> 口味的糖果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> candies = [1,<u>2,2,3</u>,4,3], k = 3
<strong>输出:</strong> 3
<strong>解释:</strong>
将[1,3]（含[2,2,3]）范围内的糖果加入[2,2,3]口味。
你可以吃各种口味的糖果[1,4,3]。
有3种独特的口味，所以返回3。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> candies = [2,2,2,<u>2,3</u>,3], k = 2
<strong>输出:</strong> 2
<strong>解释:</strong>
在[3,4]范围内（含[2,3]）的糖果中加入[2,3]口味。
你可以吃各种口味的糖果[2,2,2,3]。
有两种独特的口味，所以返回2。
请注意，你也可以分享口味为[2,2]的糖果，吃口味为[2,2,3,3]的糖果。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> candies = [2,4,5], k = 0
<strong>输出:</strong> 3
<strong>解释:</strong>
你不必给任何糖果。
你可以吃各种口味的糖果[2,4,5]。
有3种独特的口味，所以返回3。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= candies.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= candies[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= candies.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 分出的 $k$ 颗糖必须是连续一段，自己留下的是这段的补集。若对每个窗口重建口味集合，每次 $O(n)$，总时间 $O(n^2)$，在 $n\le 10^5$ 时不可行。
>
> 窗口长度固定为 $k$，右移一格时只有两端各一颗糖进出补集。用计数表维护窗口外每种口味的个数，种类数即表的大小。
>
> 初始将 $\textit{candies}[k:]$ 放入计数表，再滑过每个长度为 $k$ 的窗口，更新两端并记录种类数的最大值。

我们可以维护一个大小为 $k$ 的滑动窗口，窗口外的糖果为自己的，窗口内的 $k$ 个糖果分给妹妹和妈妈。我们可以用哈希表 $\textit{cnt}$ 记录窗口外的糖果口味以及对应的数量。

初始时，哈希表 $\textit{cnt}$ 中存储的是 $\textit{candies}[k]$ 到 $\textit{candies}[n-1]$ 的糖果口味以及对应的数量。此时糖果口味的种类数为哈希表 $\textit{cnt}$ 的大小，即 $\textit{ans} = \textit{cnt}.\textit{size}()$。

接下来，我们遍历 $[k,..n-1]$ 范围内的糖果，将当前糖果 $\textit{candies}[i]$ 加入窗口内，同时将窗口左侧的糖果 $\textit{candies}[i-k]$ 移出窗口外。然后我们更新哈希表 $\textit{cnt}$，并且更新糖果口味的种类数 $\textit{ans}$ 为 $\max(\textit{ans}, \textit{cnt}.\textit{size}())$。

遍历完所有糖果后，我们即可得到最多可保留的独特口味的糖果。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为糖果的数量。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> The $k$ shared candies form a contiguous segment; we keep the complement. Rebuilding the flavor set for every window is $O(n)$ each and $O(n^2)$ overall, which fails for $n\le 10^5$.
>
> The window length is fixed, so a shift changes the complement by one candy on each side. A frequency map of flavors outside the window has size equal to the number of unique flavors we keep.
>
> Initialize the map with $\textit{candies}[k:]$, slide every window of length $k$, update both ends, and record the maximum map size.

We can maintain a sliding window of size $k$, where the candies outside the window are for ourselves, and the $k$ candies inside the window are shared with our sister and mother. We can use a hash table $\textit{cnt}$ to record the flavors of the candies outside the window and their corresponding quantities.

Initially, the hash table $\textit{cnt}$ stores the flavors of the candies from $\textit{candies}[k]$ to $\textit{candies}[n-1]$ and their corresponding quantities. At this time, the number of candy flavors is the size of the hash table $\textit{cnt}$, that is, $\textit{ans} = \textit{cnt}.\textit{size}()$.

Next, we traverse the candies in the range $[k,..n-1]$, add the current candy $\textit{candies}[i]$ to the window, and move the candy $\textit{candies}[i-k]$ on the left side of the window out of the window. Then we update the hash table $\textit{cnt}$, and update the number of candy flavors $\textit{ans}$ to $\max(\textit{ans}, \textit{cnt}.\textit{size}())$.

After traversing all the candies, we can get the maximum number of unique flavors of candies that can be retained.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of candies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 candies 与 k, 将 candies[k:] 存入计数表 cnt"]) --> A["初始化 ans = cnt.size (窗口外独特口味数)"]
    A --> B["窗口右移 i = k 到 n-1: 左出 candies[i-k] 计入 cnt"]
    B --> C["右入 candies[i] 从 cnt 减 1, 若归零则删除该键"]
    C --> D["更新最大口味数 ans = max(ans, cnt.size)"]
    D --> E{"窗口滑动结束?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回独特口味最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2107 Number of Unique Flavors After Sharing K Candies.js](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/description/
 */

function shareCandies(candies, k) {
    const cnt = new Map();
    for (const x of candies.slice(k)){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    let ans = cnt.size;
    for(let i = k; i < candies.length; ++i){
        cnt.set(candies[i - k], (cnt.get(candies[i - k]) || 0) + 1);
        cnt.set(candies[i], (cnt.get(candies[i]) || 0) - 1);
        if (cnt.get(candies[i]) === 0) {
            cnt.delete(candies[i]);
        }
        ans = Math.max(ans, cnt.size);
    }
    return ans;
}
```

### Go

> 源码：[2107 Number of Unique Flavors After Sharing K Candies.go](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/description/

func shareCandies(candies []int, k int) (ans int) {
	cnt := map[int]int{}
	for _, c := range candies[k:] {
		cnt[c]++
	}
	ans = len(cnt)
	for i := k; i < len(candies); i++ {
		cnt[candies[i-k]]++
		cnt[candies[i]]--
		if cnt[candies[i]] == 0 {
			delete(cnt, candies[i])
		}
		ans = max(ans, len(cnt))
	}
	return
}
```

### Rust

> 源码：[2107 Number of Unique Flavors After Sharing K Candies.rs](./2107%20Number%20of%20Unique%20Flavors%20After%20Sharing%20K%20Candies.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/description/

use std::collections::HashMap;

impl Solution {
    pub fn share_candies(candies: Vec<i32>, k: i32) -> i32 {
        let mut cnt = HashMap::new();
        let n = candies.len();

        for i in k as usize..n {
            *cnt.entry(candies[i]).or_insert(0) += 1;
        }

        let mut ans = cnt.len() as i32;

        for i in k as usize..n {
            *cnt.entry(candies[i - (k as usize)]).or_insert(0) += 1;
            if let Some(x) = cnt.get_mut(&candies[i]) {
                *x -= 1;
                if *x == 0 {
                    cnt.remove(&candies[i]);
                }
            }

            ans = ans.max(cnt.len() as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2107](https://leetcode.cn/problems/number-of-unique-flavors-after-sharing-k-candies/description/) · [LeetCode #2107](https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/description/)。

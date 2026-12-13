# [2391. 收集垃圾的最少总时间 (Minimum Amount of Time to Collect Garbage)](https://leetcode.cn/problems/minimum-amount-of-time-to-collect-garbage/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-amount-of-time-to-collect-garbage/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/) | 源码：[JavaScript](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.js) · [Go](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.go) · [Rust](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串数组&nbsp;<code>garbage</code>&nbsp;，其中&nbsp;<code>garbage[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个房子的垃圾集合。<code>garbage[i]</code>&nbsp;只包含字符&nbsp;<code>'M'</code>&nbsp;，<code>'P'</code> 和&nbsp;<code>'G'</code>&nbsp;，但可能包含多个相同字符，每个字符分别表示一单位的金属、纸和玻璃。垃圾车收拾 <strong>一</strong>&nbsp;单位的任何一种垃圾都需要花费&nbsp;<code>1</code>&nbsp;分钟。</p>

<p>同时给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>travel</code>&nbsp;，其中&nbsp;<code>travel[i]</code>&nbsp;是垃圾车从房子 <code>i</code>&nbsp;行驶到房子 <code>i + 1</code>&nbsp;需要的分钟数。</p>

<p>城市里总共有三辆垃圾车，分别收拾三种垃圾。每辆垃圾车都从房子 <code>0</code>&nbsp;出发，<strong>按顺序</strong>&nbsp;到达每一栋房子。但它们 <strong>不是必须</strong>&nbsp;到达所有的房子。</p>

<p>任何时刻只有 <strong>一辆</strong>&nbsp;垃圾车处在使用状态。当一辆垃圾车在行驶或者收拾垃圾的时候，另外两辆车 <strong>不能</strong>&nbsp;做任何事情。</p>

<p>请你返回收拾完所有垃圾需要花费的 <strong>最少</strong>&nbsp;总分钟数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>garbage = ["G","P","GP","GG"], travel = [2,4,3]
<b>输出：</b>21
<strong>解释：</strong>
收拾纸的垃圾车：
1. 从房子 0 行驶到房子 1
2. 收拾房子 1 的纸垃圾
3. 从房子 1 行驶到房子 2
4. 收拾房子 2 的纸垃圾
收拾纸的垃圾车总共花费 8 分钟收拾完所有的纸垃圾。
收拾玻璃的垃圾车：
1. 收拾房子 0 的玻璃垃圾
2. 从房子 0 行驶到房子 1
3. 从房子 1 行驶到房子 2
4. 收拾房子 2 的玻璃垃圾
5. 从房子 2 行驶到房子 3
6. 收拾房子 3 的玻璃垃圾
收拾玻璃的垃圾车总共花费 13 分钟收拾完所有的玻璃垃圾。
由于没有金属垃圾，收拾金属的垃圾车不需要花费任何时间。
所以总共花费 8 + 13 = 21 分钟收拾完所有垃圾。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>garbage = ["MMM","PGM","GP"], travel = [3,10]
<b>输出：</b>37
<strong>解释：</strong>
收拾金属的垃圾车花费 7 分钟收拾完所有的金属垃圾。
收拾纸的垃圾车花费 15 分钟收拾完所有的纸垃圾。
收拾玻璃的垃圾车花费 15 分钟收拾完所有的玻璃垃圾。
总共花费 7 + 15 + 15 = 37 分钟收拾完所有的垃圾。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= garbage.length &lt;= 10<sup>5</sup></code></li>
	<li><code>garbage[i]</code> 只包含字母&nbsp;<code>'M'</code>&nbsp;，<code>'P'</code>&nbsp;和&nbsp;<code>'G'</code>&nbsp;。</li>
	<li><code>1 &lt;= garbage[i].length &lt;= 10</code></li>
	<li><code>travel.length == garbage.length - 1</code></li>
	<li><code>1 &lt;= travel[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 三辆车各收一种垃圾，都必须从房屋 $0$ 开到该种垃圾最后出现的房屋。收集时间等于所有字符数，行驶时间只取决于最远下标。 $n \le 10^5$。
>
> 一遍扫过累加字符串长度，并用哈希表记下每种垃圾的最后下标。再对 $\textit{travel}$ 做前缀和，在「恰为某车终点」的位置加上该前缀。

根据题目描述，每一辆垃圾车从房子 $0$ 出发，收集其中一种垃圾，按顺序前进，直到到达该种垃圾最后出现的房子下标为止。

因此，我们可以用一个哈希表 $\textit{last}$ 记录每种垃圾最后出现的房子下标。我们假设第 $i$ 种垃圾最后一次出现在第 $j$ 个房子，那么第 $i$ 辆车所需要的行驶时间为 $\textit{travel}[0] + \textit{travel}[1] + \cdots + \textit{travel}[j-1]$。注意，如果 $j = 0$，则不需要行驶时间。我们通过前缀和累计所有车辆的行驶时间，加上每种垃圾的总收集时间，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 和 $k$ 分别是垃圾的数量和种类。本题中 $k = 3$。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> Three trucks each collect one type and must drive from house $0$ to that type’s last house. Collection time is the total number of characters; travel depends only on the farthest index. $n \le 10^5$.
>
> One scan adds string lengths and records last indices. Prefix sums of $\textit{travel}$ are added when the prefix ends exactly at a truck’s last house.

According to the problem description, each garbage truck starts from house $0$, collects one type of garbage, and moves forward in order until it reaches the house index where this type of garbage last appears.

Therefore, we can use a hash table $\textit{last}$ to record the house index where each type of garbage last appears. We assume that the $i$-th type of garbage last appears in the $j$-th house, then the driving time required for the $i$-th truck is $\textit{travel}[0] + \textit{travel}[1] + \cdots + \textit{travel}[j-1]$. Note, if $j = 0$, no driving time is needed. We accumulate the driving time of all vehicles, add the total collection time of each type of garbage, and we can get the answer.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ and $k$ are the number and types of garbage, respectively. In this problem, $k = 3$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 garbage 与行驶时间 travel"]) --> A["遍历房屋 i 累加所有垃圾字符数，并用 last 记各类型最远下标"]
    A --> B["遍历房屋 1 到 n - 1 累加行驶时间前缀和 ts"]
    B --> C{"当前房屋恰为某垃圾车终点 last[type]?"}
    C -->|"是"| D["将该车行驶总时间 ts 累加至 ans"]
    C -->|"否"| E["继续推进到下一房屋"]
    D --> E
    E --> Z(["返回收集与行驶总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2391 Minimum Amount of Time to Collect Garbage.js](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/
 */

/**
 * @param {string[]} garbage
 * @param {number[]} travel
 * @return {number}
 */
function garbageCollection(garbage, travel) {
    const last = new Map();
    let ans = 0;
    for(let i = 0; i < garbage.length; ++i){
        const s = garbage[i];
        ans += s.length;
        for (const c of s){
            last.set(c, i);
        }
    }
    let ts = 0;
    for(let i = 1; i <= travel.length; ++i){
        ts += travel[i - 1];
        for (const [_, j] of last){
            if (i === j) {
                ans += ts;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2391 Minimum Amount of Time to Collect Garbage.go](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.go)

```go
// @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/

func garbageCollection(garbage []string, travel []int) (ans int) {
	last := map[byte]int{}
	for i, s := range garbage {
		ans += len(s)
		for j := range s {
			last[s[j]] = i
		}
	}
	ts := 0
	for i := 1; i <= len(travel); i++ {
		ts += travel[i-1]
		for _, j := range last {
			if i == j {
				ans += ts
			}
		}
	}
	return
}
```

### Rust

> 源码：[2391 Minimum Amount of Time to Collect Garbage.rs](./2391%20Minimum%20Amount%20of%20Time%20to%20Collect%20Garbage.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/

use std::collections::HashMap;

impl Solution {
    pub fn garbage_collection(garbage: Vec<String>, travel: Vec<i32>) -> i32 {
        let mut last: HashMap<char, usize> = HashMap::new();
        let mut ans = 0;
        for (i, s) in garbage.iter().enumerate() {
            ans += s.len() as i32;
            for c in s.chars() {
                last.insert(c, i);
            }
        }
        let mut ts = 0;
        for (i, t) in travel.iter().enumerate() {
            ts += t;
            for &j in last.values() {
                if i + 1 == j {
                    ans += ts;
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
- 题目来源：[力扣中文 #2391](https://leetcode.cn/problems/minimum-amount-of-time-to-collect-garbage/description/) · [LeetCode #2391](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/)。

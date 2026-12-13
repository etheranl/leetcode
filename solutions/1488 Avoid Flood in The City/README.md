# [1488. 避免洪水泛滥 (Avoid Flood in The City)](https://leetcode.cn/problems/avoid-flood-in-the-city/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`二分查找`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/avoid-flood-in-the-city/description/) · [LeetCode 英文题面](https://leetcode.com/problems/avoid-flood-in-the-city/description/) | 源码：[JavaScript](./1488%20Avoid%20Flood%20in%20The%20City.js) · [Go](./1488%20Avoid%20Flood%20in%20The%20City.go) · [Rust](./1488%20Avoid%20Flood%20in%20The%20City.rs)

## 题目描述

<p>你的国家有 10<sup>9</sup> 个湖泊，所有湖泊一开始都是空的。当第 <code>n</code>&nbsp;个湖泊下雨前是空的，那么它就会装满水。如果第 <code>n</code>&nbsp;个湖泊下雨前是 <strong>满的&nbsp;</strong>，这个湖泊会发生 <strong>洪水</strong> 。你的目标是避免任意一个湖泊发生洪水。</p>

<p>给你一个整数数组&nbsp;<code>rains</code>&nbsp;，其中：</p>

<ul>
	<li><code>rains[i] &gt; 0</code>&nbsp;表示第 <code>i</code>&nbsp;天时，第 <code>rains[i]</code>&nbsp;个湖泊会下雨。</li>
	<li><code>rains[i] == 0</code>&nbsp;表示第 <code>i</code>&nbsp;天没有湖泊会下雨，你&nbsp;<strong>必须</strong> 选择 <strong>一个</strong>&nbsp;湖泊并 <strong>抽干</strong>&nbsp;这个湖泊的水。</li>
</ul>

<p>请返回一个数组<em>&nbsp;</em><code>ans</code>&nbsp;，满足：</p>

<ul>
	<li><code>ans.length == rains.length</code></li>
	<li>如果&nbsp;<code>rains[i] &gt; 0</code> ，那么<code>ans[i] == -1</code>&nbsp;。</li>
	<li>如果&nbsp;<code>rains[i] == 0</code>&nbsp;，<code>ans[i]</code>&nbsp;是你第&nbsp;<code>i</code>&nbsp;天选择抽干的湖泊。</li>
</ul>

<p>如果有多种可行解，请返回它们中的 <strong>任意一个</strong>&nbsp;。如果没办法阻止洪水，请返回一个 <strong>空的数组</strong>&nbsp;。</p>

<p>请注意，如果你选择抽干一个装满水的湖泊，它会变成一个空的湖泊。但如果你选择抽干一个空的湖泊，那么将无事发生。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rains = [1,2,3,4]
<strong>输出：</strong>[-1,-1,-1,-1]
<strong>解释：</strong>第一天后，装满水的湖泊包括 [1]
第二天后，装满水的湖泊包括 [1,2]
第三天后，装满水的湖泊包括 [1,2,3]
第四天后，装满水的湖泊包括 [1,2,3,4]
没有哪一天你可以抽干任何湖泊的水，也没有湖泊会发生洪水。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rains = [1,2,0,0,2,1]
<strong>输出：</strong>[-1,-1,2,1,-1,-1]
<strong>解释：</strong>第一天后，装满水的湖泊包括 [1]
第二天后，装满水的湖泊包括 [1,2]
第三天后，我们抽干湖泊 2 。所以剩下装满水的湖泊包括 [1]
第四天后，我们抽干湖泊 1 。所以暂时没有装满水的湖泊了。
第五天后，装满水的湖泊包括 [2]。
第六天后，装满水的湖泊包括 [1,2]。
可以看出，这个方案下不会有洪水发生。同时， [-1,-1,1,2,-1,-1] 也是另一个可行的没有洪水的方案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rains = [1,2,0,1,2]
<strong>输出：</strong>[]
<strong>解释：</strong>第二天后，装满水的湖泊包括 [1,2]。我们可以在第三天抽干一个湖泊的水。
但第三天后，湖泊 1 和 2 都会再次下雨，所以不管我们第三天抽干哪个湖泊的水，另一个湖泊都会发生洪水。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rains.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= rains[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二分查找

> **思考**
>
> $n\le 10^5$，同一湖泊第二次下雨前必须抽干，否则洪水。晴天应留给「最近将再次下雨且尚未抽干」的湖，且抽干日必须在上次下雨之后。
>
> 有序集合保存晴天下标，哈希表记下每湖上次下雨日。再次下雨时在晴天中二分出第一次晚于该日的空档；没有则失败。未使用的晴天填 $1$。

我们将所有晴天都存入 $\textit{sunny}$ 数组或者有序集合中，使用哈希表 $\textit{rainy}$ 记录每个湖泊最近一次下雨的日期。初始化答案数组 $\textit{ans}$ 每个元素为 $-1$。

接下来，我们遍历 $\textit{rains}$ 数组。对于每个下雨的日期 $i$，如果 $\textit{rainy}[\textit{rains}[i]]$ 存在，说明该湖泊在之前下过雨，那么我们需要找到 $\textit{sunny}$ 数组中第一个大于 $\textit{rainy}[\textit{rains}[i]]$ 的日期，将其替换为下雨的日期，否则说明无法阻止洪水，返回空数组。对于没下雨的日期 $i$，我们将 $i$ 存入 $\textit{sunny}$ 数组中，并且将 $\textit{ans}[i]$ 置为 $1$。

遍历结束，返回答案数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{rains}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Binary Search

> **Thinking**
>
> $n\le 10^5$. A lake that rains a second time must have been dried after the previous rain. A dry day should be spent on the lake that will rain again soonest among those still full.
>
> Store dry days in a sorted list and the last rain day of each lake in a map. On a repeat rain, binary-search the first dry day after that last rain; if none exists, fail. Unused dry days become $1$.

We store all sunny days in the $\textit{sunny}$ array or a sorted set, and use the hash table $\textit{rainy}$ to record the last rainy day for each lake. We initialize the answer array $\textit{ans}$ with each element set to $-1$.

Next, we traverse the $\textit{rains}$ array. For each rainy day $i$, if $\textit{rainy}[\textit{rains}[i]]$ exists, it means that the lake has rained before, so we need to find the first date in the $\textit{sunny}$ array that is greater than $\textit{rainy}[\textit{rains}[i]]$, and replace it with the rainy day. Otherwise, it means that the flood cannot be prevented, and we return an empty array. For each non-rainy day $i$, we store $i$ in the $\textit{sunny}$ array and set $\textit{ans}[i]$ to $1$.

After the traversal, we return the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{rains}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rains 数组"]) --> A["初始化 fullLakes 表、晴天下标表 dryDays、ans 全 -1"]
    A --> B["遍历第 i 天降雨 rains[i]"]
    B --> C{"rains[i] == 0?"}
    C -->|"是"| D["将下标 i 加入 dryDays"]
    C -->|"否"| E{"该湖是否已满?"}
    E -->|"是"| F["在 dryDays 二分找首个 大于 上次下雨日的晴天填入该湖"]
    E -->|"否"| G["更新 fullLakes[lake] = i"]
    F --> G
    G --> Z(["无可用晴天返空，否则余下晴天填 1 返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1488 Avoid Flood in The City.js](./1488%20Avoid%20Flood%20in%20The%20City.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/avoid-flood-in-the-city/description/
 */

/**
 * @param {number[]} rains
 * @return {number[]}
 */
var avoidFlood = function(rains) {
  const fullLakes = new Map();
  const dryDays = [];
  const result = new Array(rains.length).fill(-1);

  for (let i = 0; i < rains.length; i++) {
    if (rains[i] === 0) {
      dryDays.push(i);
    } else {
      if (fullLakes.has(rains[i])) {
        const lastRain = fullLakes.get(rains[i]);
        let found = false;
        for (let j = 0; j < dryDays.length; j++) {
          if (dryDays[j] > lastRain) {
            result[dryDays[j]] = rains[i];
            dryDays.splice(j, 1);
            found = true;
            break;
          }
        }
        if (!found) return [];
      }
      fullLakes.set(rains[i], i);
    }
  }

  for (const dryDay of dryDays) {
    result[dryDay] = 1;
  }

  return result;
};
```

### Go

> 源码：[1488 Avoid Flood in The City.go](./1488%20Avoid%20Flood%20in%20The%20City.go)

```go
// @desc see:https://leetcode.com/problems/avoid-flood-in-the-city/description/

func avoidFlood(rains []int) []int {
	n := len(rains)
	ans := make([]int, n)
	for i := range ans {
		ans[i] = -1
	}

	sunny := redblacktree.New[int, struct{}]()
	rainy := map[int]int{}

	for i, v := range rains {
		if v > 0 {
			if last, ok := rainy[v]; ok {
				node, found := sunny.Ceiling(last + 1)
				if !found {
					return []int{}
				}
				t := node.Key
				ans[t] = v
				sunny.Remove(t)
			}
			rainy[v] = i
		} else {
			sunny.Put(i, struct{}{})
			ans[i] = 1
		}
	}
	return ans
}
```

### Rust

> 源码：[1488 Avoid Flood in The City.rs](./1488%20Avoid%20Flood%20in%20The%20City.rs)

```rust
// @desc see:https://leetcode.com/problems/avoid-flood-in-the-city/description/

use std::collections::{BTreeSet, HashMap};

impl Solution {
    pub fn avoid_flood(rains: Vec<i32>) -> Vec<i32> {
        let n = rains.len();
        let mut ans = vec![-1; n];
        let mut sunny = BTreeSet::new();
        let mut rainy = HashMap::new();

        for (i, &v) in rains.iter().enumerate() {
            if v > 0 {
                if let Some(&last) = rainy.get(&v) {
                    if let Some(&t) = sunny.range((last + 1) as usize..).next() {
                        ans[t] = v;
                        sunny.remove(&t);
                    } else {
                        return vec![];
                    }
                }
                rainy.insert(v, i as i32);
            } else {
                sunny.insert(i);
                ans[i] = 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1488](https://leetcode.cn/problems/avoid-flood-in-the-city/description/) · [LeetCode #1488](https://leetcode.com/problems/avoid-flood-in-the-city/description/)。

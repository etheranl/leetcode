# [825. 适龄的朋友 (Friends Of Appropriate Ages)](https://leetcode.cn/problems/friends-of-appropriate-ages/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/friends-of-appropriate-ages/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friends-of-appropriate-ages/description/) | 源码：[JavaScript](./825%20Friends%20Of%20Appropriate%20Ages.js) · [Go](./825%20Friends%20Of%20Appropriate%20Ages.go) · [Rust](./825%20Friends%20Of%20Appropriate%20Ages.rs)

## 题目描述

<p>在社交媒体网站上有 <code>n</code> 个用户。给你一个整数数组 <code>ages</code> ，其中 <code>ages[i]</code> 是第 <code>i</code> 个用户的年龄。</p>

<p>如果下述任意一个条件为真，那么用户 <code>x</code> 将不会向用户 <code>y</code>（<code>x != y</code>）发送好友请求：</p>

<ul>
	<li><code>ages[y] &lt;= 0.5 * ages[x] + 7</code></li>
	<li><code>ages[y] &gt; ages[x]</code></li>
	<li><code>ages[y] &gt; 100 &amp;&amp; ages[x] &lt; 100</code></li>
</ul>

<p>否则，<code>x</code> 将会向 <code>y</code> 发送一条好友请求。</p>

<p>注意，如果 <code>x</code> 向 <code>y</code> 发送一条好友请求，<code>y</code> 不必也向 <code>x</code> 发送一条好友请求。另外，用户不会向自己发送好友请求。</p>

<p>返回在该社交媒体网站上产生的好友请求总数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>ages = [16,16]
<strong>输出：</strong>2
<strong>解释：</strong>2 人互发好友请求。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>ages = [16,17,18]
<strong>输出：</strong>2
<strong>解释：</strong>产生的好友请求为 17 -&gt; 16 ，18 -&gt; 17 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>ages = [20,30,100,110,120]
<strong>输出：</strong>3
<strong>解释：</strong>产生的好友请求为 110 -&gt; 100 ，120 -&gt; 110 ，120 -&gt; 100 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == ages.length</code></li>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= ages[i] &lt;= 120</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 好友请求的条件只依赖两个年龄，且年龄范围仅 $1\ldots 120$，而 $n$ 可达 $2\cdot 10^4$。两两枚举人会重复计算相同年龄对。
>
> 先计数每个年龄的人数，再枚举年龄对 $(x,y)$ 判断是否满足三个不等式。同一年龄内部要去掉自己给自己发请求，贡献为 $x\cdot(y-[x=y])$。

我们可以用一个长度为 $121$ 的数组 $\textit{cnt}$ 记录每个年龄的人数。

接下来，枚举所有可能的年龄对 $(ax, ay)$，如果 $ax$ 和 $ay$ 不满足题目中的任意一个条件，这些年龄对 $(ax, ay)$ 就可以互发好友请求。

此时，如果 $ax = ay$，年龄相同，那么 $ax$ 和 $ay$ 之间的好友请求数为 $\textit{cnt}[ax] \times (\textit{cnt}[ax] - 1)$；否则，年龄不同，那么 $ax$ 和 $ay$ 之间的好友请求数为 $\textit{cnt}[ax] \times \textit{cnt}[ay]$。我们将这些好友请求数累加到答案中即可。

时间复杂度 $O(n + m^2)$。其中 $n$ 是数组 $\textit{ages}$ 的长度，而 $m$ 是年龄的最大值，本题中 $m = 121$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Whether $x$ may request $y$ depends only on the two ages, which lie in $1\ldots 120$, while $n$ can be $2\cdot 10^4$. Pairing people repeats the same age pairs.
>
> Count people per age, then enumerate age pairs and test the three inequalities. Requests within the same age exclude self-requests, so the product is $x\cdot(y-[x=y])$.

We can use an array $\textit{cnt}$ of length $121$ to record the number of people of each age.

Next, we enumerate all possible age pairs $(ax, ay)$. If $ax$ and $ay$ satisfy the conditions given in the problem, these age pairs $(ax, ay)$ can send friend requests to each other.

If $ax = ay$, meaning the ages are the same, then the number of friend requests between $ax$ and $ay$ is $\textit{cnt}[ax] \times (\textit{cnt}[ax] - 1)$. Otherwise, if the ages are different, the number of friend requests between $ax$ and $ay$ is $\textit{cnt}[ax] \times \textit{cnt}[ay]$. We accumulate these friend request counts into the answer.

The time complexity is $O(n + m^2)$, where $n$ is the length of the array $\textit{ages}$, and $m$ is the maximum age, which is $121$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入年龄数组 ages"]) --> A["用计数数组 cnt[1..120] 统计各年龄人数"]
    A --> B["二重循环枚举年龄对 (ax, ay)"]
    B --> C{"满足所有好友请求条件?"}
    C -->|"否"| D["跳过当前年龄对"]
    C -->|"是"| E["累加 cnt[ax] × (cnt[ay] - [ax == ay])"]
    D --> F{"全部年龄对枚举结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回总请求数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[825 Friends Of Appropriate Ages.js](./825%20Friends%20Of%20Appropriate%20Ages.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/friends-of-appropriate-ages/description/
 */

/**
 * @param {number[]} ages
 * @return {number}
 */
function numFriendRequests(ages) {
    const m = 121;
    const cnt = Array(m).fill(0);
    for (const x of ages){
        cnt[x]++;
    }
    let ans = 0;
    for(let ax = 0; ax < m; ax++){
        for(let ay = 0; ay < m; ay++){
            if (ay <= 0.5 * ax + 7 || ay > ax || ay > 100 && ax < 100) {
                continue;
            }
            ans += cnt[ax] * (cnt[ay] - (ax === ay ? 1 : 0));
        }
    }
    return ans;
}
```

### Go

> 源码：[825 Friends Of Appropriate Ages.go](./825%20Friends%20Of%20Appropriate%20Ages.go)

```go
// @desc see:https://leetcode.com/problems/friends-of-appropriate-ages/description/

func numFriendRequests(ages []int) (ans int) {
	cnt := [121]int{}
	for _, x := range ages {
		cnt[x]++
	}
	for ax, x := range cnt {
		for ay, y := range cnt {
			if ay <= ax/2+7 || ay > ax || (ay > 100 && ax < 100) {
				continue
			}
			if ax == ay {
				ans += x * (x - 1)
			} else {
				ans += x * y
			}
		}
	}

	return
}
```

### Rust

> 源码：[825 Friends Of Appropriate Ages.rs](./825%20Friends%20Of%20Appropriate%20Ages.rs)

```rust
// @desc see:https://leetcode.com/problems/friends-of-appropriate-ages/description/

impl Solution {
    fn lower_bound(values: &[i32], target: i32) -> usize {
        values.partition_point(|&value| value < target)
    }

    fn iter_chunks(values: &[i32], mut f: impl FnMut(&[i32], i32, usize)) {
        let mut prev = values[0];
        let mut start = 0;
        let mut i = 1;

        while let Some(&value) = values.get(i) {
            if value != prev {
                f(&values[..start], prev, i - start);

                prev = value;
                start = i;
            }

            i += 1;
        }

        f(&values[..start], prev, i - start);
    }

    pub fn num_friend_requests(ages: Vec<i32>) -> i32 {
        let ages = {
            let mut ages = ages;

            ages.sort_unstable();

            ages
        };

        let mut result = 0;
        let mut low = 0;
        let mut high = 0;

        Self::iter_chunks(&ages, |prev, age, count| {
            if age > 14 {
                result += count * (count - 1);
            }

            low += Self::lower_bound(&prev[low..], age / 2 + 8);
            high = high.max(low);
            high += Self::lower_bound(&prev[high..], age + 1);
            result += (high - low) * count;
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #825](https://leetcode.cn/problems/friends-of-appropriate-ages/description/) · [LeetCode #825](https://leetcode.com/problems/friends-of-appropriate-ages/description/)。

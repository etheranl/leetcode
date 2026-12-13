# [1010. 总持续时间可被 60 整除的歌曲 (Pairs of Songs With Total Durations Divisible by 60)](https://leetcode.cn/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/) | 源码：[JavaScript](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.js) · [Go](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.go) · [Rust](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.rs)

## 题目描述

<p>在歌曲列表中，第 <code>i</code> 首歌曲的持续时间为 <code>time[i]</code> 秒。</p>

<p>返回其总持续时间（以秒为单位）可被 <code>60</code> 整除的歌曲对的数量。形式上，我们希望下标数字 <code>i</code> 和 <code>j</code> 满足&nbsp; <code>i &lt; j</code> 且有&nbsp;<code>(time[i] + time[j]) % 60 == 0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>time = [30,20,150,100,40]
<strong>输出：</strong>3
<strong>解释：</strong>这三对的总持续时间可被 60 整除：
(time[0] = 30, time[2] = 150): 总持续时间 180
(time[1] = 20, time[3] = 100): 总持续时间 120
(time[1] = 20, time[4] = 40): 总持续时间 60
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>time = [60,60,60]
<strong>输出：</strong>3
<strong>解释：</strong>所有三对的总持续时间都是 120，可以被 60 整除。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= time.length &lt;= 6 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= time[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 计数

> **思考**
>
> 枚举所有无序对判断时长之和是否整除 $60$，在 $n\le 6\times 10^4$ 时为平方级。配对只依赖对 $60$ 取模后的余数。
>
> 若 $x=a\bmod 60$，则与之匹配的余数是 $y=(60-x)\bmod 60$。对每个已出现的 $y$ 计数，即可在读入当前歌时累加合法对数。
>
> 用长度为 $60$ 的计数表边遍历边查询再更新，避免把同一首歌与自己配对，时间和余数域均为线性。

如果一个数对 $(a, b)$ 之和能被 $60$ 整除，即 $(a + b) \bmod 60 = 0$，那么 $(a \bmod 60 + b \bmod 60) \bmod 60 = 0$，不妨记 $x=a \bmod 60$, $y = b \bmod 60$，那么有 $(x + y) \bmod 60 = 0$，即 $y=(60 - x) \bmod 60$。

因此，我们可以遍历歌曲列表，用一个长度为 $60$ 的数组 $\textit{cnt}$ 记录每个余数 $x$ 出现的次数。对于当前的 $x$，如果数组 $\textit{cnt}$ 中存在余数 $y = (60 - x) \bmod 60$，那么将 $\textit{cnt}[y]$ 累加进答案中。然后，将 $x$ 在数组 $\textit{cnt}$ 中的出现次数加 $1$。继续遍历，直到遍历完整个歌曲列表。

遍历结束后，即可得到满足条件的歌曲对数目。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是歌曲列表的长度；而 $C$ 是余数的可能取值，这里 $C=60$。

## Solution Explanation (English)

### Solution 1: Math + Counting

> **Thinking**
>
> Checking every pair for a sum divisible by $60$ is quadratic in $n\le 6\times 10^4$. Pairing depends only on remainders modulo $60$.
>
> If $x=a\bmod 60$, the complementary remainder is $y=(60-x)\bmod 60$. Counting previous $y$ values lets us add valid pairs as each song arrives.
>
> A table of size $60$ is queried and then updated in one pass, so a song is never paired with itself. Time is linear in $n$.

If the sum of a pair $(a, b)$ is divisible by $60$, i.e., $(a + b) \bmod 60 = 0$, then $(a \bmod 60 + b \bmod 60) \bmod 60 = 0$. Let $x = a \bmod 60$ and $y = b \bmod 60$, then $(x + y) \bmod 60 = 0$, which means $y = (60 - x) \bmod 60$.

Therefore, we can iterate over the song list and use an array $\textit{cnt}$ of length $60$ to record the number of occurrences of each remainder $x$. For the current $x$, if there exists a remainder $y = (60 - x) \bmod 60$ in array $\textit{cnt}$, we add $\textit{cnt}[y]$ to the answer. Then we increment the count of $x$ in array $\textit{cnt}$ by $1$. We continue iterating until the entire song list has been traversed.

After the iteration, we get the number of song pairs that satisfy the condition.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the song list and $C$ is the number of possible remainders, here $C = 60$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入歌曲时长数组 time"]) --> A["初始化长度为 60 的余数计数表 cnt"]
    A --> B["遍历时长 t, 计算 x = t % 60"]
    B --> C["计算互补余数 y = (60 - x) % 60"]
    C --> D["累加 ans += cnt[y]"]
    D --> E["更新 cnt[x]++"]
    E --> B
    B -->|"遍历完成"| Z(["返回总对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1010 Pairs of Songs With Total Durations Divisible by 60.js](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/
 */

/**
 * @param {number[]} time
 * @return {number}
 */
function numPairsDivisibleBy60(time) {
    const cnt = new Array(60).fill(0);
    let ans = 0;
    for (let x of time){
        x %= 60;
        const y = (60 - x) % 60;
        ans += cnt[y];
        ++cnt[x];
    }
    return ans;
}
```

### Go

> 源码：[1010 Pairs of Songs With Total Durations Divisible by 60.go](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.go)

```go
// @desc see:https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/

func numPairsDivisibleBy60(time []int) (ans int) {
	cnt := [60]int{}
	for _, x := range time {
		x %= 60
		y := (60 - x) % 60
		ans += cnt[y]
		cnt[x]++
	}
	return
}
```

### Rust

> 源码：[1010 Pairs of Songs With Total Durations Divisible by 60.rs](./1010%20Pairs%20of%20Songs%20With%20Total%20Durations%20Divisible%20by%2060.rs)

```rust
// @desc see:https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/

impl Solution {
    pub fn num_pairs_divisible_by60(time: Vec<i32>) -> i32 {
        let mut cnt = [0i32; 60];
        let mut ans: i32 = 0;
        for mut x in time {
            x %= 60;
            let y = (60 - x) % 60;
            ans += cnt[y as usize];
            cnt[x as usize] += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1010](https://leetcode.cn/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/) · [LeetCode #1010](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/)。

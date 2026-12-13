# [3964. 照亮道路的最少灯泡数 (Minimum Lights to Illuminate a Road)](https://leetcode.cn/problems/minimum-lights-to-illuminate-a-road/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-lights-to-illuminate-a-road/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/) | 源码：[JavaScript](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.js) · [Go](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.go) · [Rust](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>lights</code>，表示一条路上从 0 到 <code>n - 1</code>&nbsp;有 <code>n</code>&nbsp;个位置。</p>

<p>对于每个位置 <code>i</code>：</p>

<ul>
	<li>如果 <code>lights[i] = v</code>，其中 <code>v &gt; 0</code>，则在位置 <code>i</code> 有一个正常工作的灯泡，它&nbsp;<strong>照亮&nbsp;</strong>从 <code>max(0, i - v)</code> 到 <code>min(n - 1, i + v)</code>（包含边界）的每个位置。</li>
	<li>如果 <code>lights[i] = 0</code>，则在位置 <code>i</code> 没有正常工作的灯泡。</li>
</ul>

<p>如果一个位置被&nbsp;<strong>至少&nbsp;</strong>一个正常工作的灯泡照亮，则该位置是&nbsp;<strong>可见的&nbsp;</strong>。</p>

<p>你可以在&nbsp;<strong>任意&nbsp;</strong>位置安装&nbsp;<strong>额外的&nbsp;</strong>灯泡。每个安装在位置 <code>j</code> 的额外灯泡将<strong>照亮</strong>从 <code>max(0, j - 1)</code> 到 <code>min(n - 1, j + 1)</code>（包含边界）的位置。</p>

<p>返回使路上&nbsp;<strong>每个&nbsp;</strong>位置都可见所需安装的最少额外灯泡数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">lights = [0,0,0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优放置方案是：</p>

<ul>
	<li>在位置 1 安装一个额外的灯泡，照亮位置 <code>[0, 1, 2]</code>。</li>
	<li>在位置 3 安装一个额外的灯泡，照亮位置 <code>[2, 3]</code>。</li>
</ul>

<p>因此，所需的最少额外灯泡数量为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">lights = [0,0,0,2,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>因为 <code>lights[3] = 2</code>，所以位置 3 正常工作的灯泡照亮了位置 <code>[1, 2, 3, 4]</code>。</li>
	<li>在位置 1 安装一个额外的灯泡照亮了位置 <code>[0, 1, 2]</code>，使每个位置都可见。</li>
	<li>因此，所需的最少额外灯泡数量为 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == lights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= lights[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 前缀和

> **思考**
>
> 已有灯覆盖是区间加，未覆盖的连续段需要新灯，每盏新灯最多照亮 $3$ 个连续空位。 $n\le 10^5$，先差分数组写入每盏已有灯的 $[i-v,i+v]$，前缀和得到各点覆盖次数。
>
> 再扫描覆盖为 $0$ 的极大段，长度为 $k$ 时需要 $\lceil(k+2)/3\rceil$ 盏。差分保证覆盖统计为 $O(n)$。

我们注意到，对于每个位置 $i$，如果 $\textit{lights}[i] = v$，其中 $v > 0$，则位置 $i$ 被照亮，且照亮范围为 $[i - v, i + v]$。我们可以利用差分数组来维护每个位置的照亮范围。

我们定义一个长度为 $n$ 的数组 $d$，对于每个位置 $i$，如果 $\textit{lights}[i] = v$，其中 $v > 0$，则将 $d[i - v]$ 加 $1$，将 $d[i + v + 1]$ 减 $1$。

然后，我们对 $d$ 进行前缀和运算，得到每个位置的照亮范围。

最后，我们遍历 $d$，找出每段连续的 $0$ 的长度，如果长度为 $k$，则需要安装 $\lceil \frac{k + 2}{3} \rceil$ 个灯泡，累加答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为路灯数量。

## Solution Explanation (English)

### Solution 1: Difference Array + Prefix Sum

> **Thinking**
>
> Existing lamps are range coverage; each dark run needs new lamps that light at most three consecutive empties. $n\le 10^5$, so a difference array records every lamp’s $[i-v,i+v]$ and a prefix sum yields coverage.
>
> Then scan maximal zero-runs of length $k$ and add $\lceil(k+2)/3\rceil$. The difference array keeps coverage linear.

We notice that for each position $i$, if $\textit{lights}[i] = v$ where $v > 0$, then position $i$ is illuminated, and the illumination range is $[i - v, i + v]$. We can use a difference array to maintain the illumination range at each position.

We define an array $d$ of length $n$. For each position $i$, if $\textit{lights}[i] = v$ where $v > 0$, we add $1$ to $d[i - v]$ and subtract $1$ from $d[i + v + 1]$.

Then, we compute the prefix sum of $d$ to obtain the illumination status at each position.

Finally, we traverse $d$, find the length of each consecutive segment of $0$s, and if the length is $k$, we need to install $\lceil \frac{k + 2}{3} \rceil$ lights. We accumulate the answer accordingly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of street lights.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入灯光数组 lights"]) --> A["构建差分数组 d 写入已有灯区间 [i-v, i+v] 增量"]
    A --> B["计算差分前缀和还原各位置被照亮次数"]
    B --> C["扫描所有连续未被照亮的极大区间段"]
    C --> D["对长度为 k 的暗段累加 ⌈(k + 2) / 3⌉ 盏新灯"]
    D --> C
    C -->|"扫描完成"| Z(["返回最少新增灯泡数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3964 Minimum Lights to Illuminate a Road.js](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/
 */

/**
 * @param {number[]} lights
 * @return {number}
 */
function minLights(lights) {
    const n = lights.length;
    const d = Array(n).fill(0);
    for(let i = 0; i < n; i++){
        const v = lights[i];
        if (v > 0) {
            const l = Math.max(0, i - v);
            const r = Math.min(n - 1, i + v);
            d[l]++;
            if (r + 1 < n) {
                d[r + 1]--;
            }
        }
    }
    let s = 0, cnt = 0, ans = 0;
    for (const x of d){
        s += x;
        if (s === 0) {
            cnt++;
        } else {
            ans += Math.floor((cnt + 2) / 3);
            cnt = 0;
        }
    }
    ans += Math.floor((cnt + 2) / 3);
    return ans;
}
```

### Go

> 源码：[3964 Minimum Lights to Illuminate a Road.go](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.go)

```go
// @desc see:https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/

func minLights(lights []int) int {
	n := len(lights)
	d := make([]int, n)

	for i, v := range lights {
		if v > 0 {
			l := max(0, i-v)
			r := min(n-1, i+v)
			d[l]++
			if r+1 < n {
				d[r+1]--
			}
		}
	}

	s, cnt, ans := 0, 0, 0
	for _, x := range d {
		s += x
		if s == 0 {
			cnt++
		} else {
			ans += (cnt + 2) / 3
			cnt = 0
		}
	}

	ans += (cnt + 2) / 3
	return ans
}
```

### Rust

> 源码：[3964 Minimum Lights to Illuminate a Road.rs](./3964%20Minimum%20Lights%20to%20Illuminate%20a%20Road.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/

impl Solution {
    pub fn min_lights(lights: Vec<i32>) -> i32 {
        let n = lights.len();
        let mut d = vec![0; n];
        for (i, &v) in lights.iter().enumerate() {
            if v > 0 {
                let l = 0.max(i as i32 - v) as usize;
                let r = (n as i32 - 1).min(i as i32 + v) as usize;
                d[l] += 1;
                if r + 1 < n {
                    d[r + 1] -= 1;
                }
            }
        }
        let (mut s, mut cnt, mut ans) = (0, 0, 0);
        for x in d {
            s += x;
            if s == 0 {
                cnt += 1;
            } else {
                ans += (cnt + 2) / 3;
                cnt = 0;
            }
        }
        ans += (cnt + 2) / 3;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3964](https://leetcode.cn/problems/minimum-lights-to-illuminate-a-road/description/) · [LeetCode #3964](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/)。

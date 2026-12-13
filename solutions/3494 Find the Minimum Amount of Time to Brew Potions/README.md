# [3494. 酿造药水需要的最少总时间 (Find the Minimum Amount of Time to Brew Potions)](https://leetcode.cn/problems/find-the-minimum-amount-of-time-to-brew-potions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-minimum-amount-of-time-to-brew-potions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/description/) | 源码：[JavaScript](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.js) · [Go](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.go) · [Rust](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.rs)

## 题目描述

<p>给你两个长度分别为 <code>n</code>&nbsp;和 <code>m</code>&nbsp;的整数数组&nbsp;<code>skill</code> 和 <code><font face="monospace">mana</font></code><font face="monospace">&nbsp;。</font></p>

<p>在一个实验室里，有&nbsp;<code>n</code> 个巫师，他们必须按顺序酿造 <code>m</code> 个药水。每个药水的法力值为&nbsp;<code>mana[j]</code>，并且每个药水 <strong>必须&nbsp;</strong>依次通过&nbsp;<strong>所有 </strong>巫师处理，才能完成酿造。第 <code>i</code>&nbsp;个巫师在第 <code>j</code> 个药水上处理需要的时间为 <code>time<sub>ij</sub> = skill[i] * mana[j]</code>。</p>

<p>由于酿造过程非常精细，药水在当前巫师完成工作后&nbsp;<strong>必须&nbsp;</strong>立即传递给下一个巫师并开始处理。这意味着时间必须保持 <strong>同步</strong>，确保每个巫师在药水到达时 <strong>马上</strong>&nbsp;开始工作。</p>

<p>返回酿造所有药水所需的 <strong>最短</strong>&nbsp;总时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = [1,5,2,4], mana = [5,1,4,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">110</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">药水编号</th>
			<th style="border: 1px solid black;">开始时间</th>
			<th style="border: 1px solid black;">巫师 0 完成时间</th>
			<th style="border: 1px solid black;">巫师 1 完成时间</th>
			<th style="border: 1px solid black;">巫师 2 完成时间</th>
			<th style="border: 1px solid black;">巫师 3 完成时间</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">30</td>
			<td style="border: 1px solid black;">40</td>
			<td style="border: 1px solid black;">60</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">52</td>
			<td style="border: 1px solid black;">53</td>
			<td style="border: 1px solid black;">58</td>
			<td style="border: 1px solid black;">60</td>
			<td style="border: 1px solid black;">64</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">54</td>
			<td style="border: 1px solid black;">58</td>
			<td style="border: 1px solid black;">78</td>
			<td style="border: 1px solid black;">86</td>
			<td style="border: 1px solid black;">102</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">86</td>
			<td style="border: 1px solid black;">88</td>
			<td style="border: 1px solid black;">98</td>
			<td style="border: 1px solid black;">102</td>
			<td style="border: 1px solid black;">110</td>
		</tr>
	</tbody>
</table>

<p>举个例子，为什么巫师 0 不能在时间 <code>t = 52</code> 前开始处理第 1<span style="font-size: 10.5px;"> </span>个药水，假设巫师们在时间 <code>t = 50</code> 开始准备第 1&nbsp;个药水。时间 <code>t = 58</code> 时，巫师 2 已经完成了第 1&nbsp;个药水的处理，但巫师 3 直到时间 <code>t = 60</code>&nbsp;仍在处理第 0&nbsp;个药水，无法马上开始处理第 1个药水。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = [1,1,1], mana = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ol>
	<li>第 0&nbsp;个药水的准备从时间 <code>t = 0</code> 开始，并在时间 <code>t = 3</code> 完成。</li>
	<li>第 1&nbsp;个药水的准备从时间 <code>t = 1</code> 开始，并在时间 <code>t = 4</code> 完成。</li>
	<li>第 2&nbsp;个药水的准备从时间 <code>t = 2</code> 开始，并在时间 <code>t = 5</code> 完成。</li>
</ol>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = [1,2,3,4], mana = [1,2]</span></p>

<p><strong>输出：</strong> 21</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == skill.length</code></li>
	<li><code>m == mana.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 5000</code></li>
	<li><code>1 &lt;= mana[i], skill[i] &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 巫师流水线酿药水，药水必须连续传下去，下一名立刻开工。 $n,m\le 5000$，状态是「上一瓶各巫师的完成时刻」。
>
> 当前瓶的开始时刻不能早于本人做完上一瓶，也不能早于上一名刚做完本瓶。正向扫一遍得到本瓶总完成时间。
>
> 由于中间不能等待，各巫师的完成时刻可由最后一名倒推： $f[i]=f[i+1]-\textit{skill}[i+1]\cdot x$。处理完所有瓶后 $f[n-1]$ 即答案。

我们定义 $f[i]$ 表示巫师 $i$ 完成上一瓶药水的时间。

对于当前的药水 $x$，我们需要计算每个巫师完成该药水的时间。定义 $\textit{tot}$ 表示当前药水完成的时间，初始时 $\textit{tot} = 0$。

对于每个巫师 $i$，他开始处理当前药水的时间为 $\max(\textit{tot}, f[i])$，处理该药水需要的时间为 $\textit{skill}[i] \times \textit{mana}[x]$，因此他完成该药水的时间为 $\max(\textit{tot}, f[i]) + \textit{skill}[i] \times \textit{mana}[x]$。我们更新 $\textit{tot}$ 为该值。

由于酿造过程要求药水在当前巫师完成工作后必须立即传递给下一个巫师并开始处理，因此我们需要更新每个巫师完成上一瓶药水的时间 $f[i]$。对于最后一个巫师 $n-1$，我们直接将 $f[n-1]$ 更新为 $\textit{tot}$。对于其他巫师 $i$，我们可以通过倒序遍历来更新 $f[i]$，具体地， $f[i] = f[i+1] - \textit{skill}[i+1] \times \textit{mana}[x]$。

最终 $f[n-1]$ 即为所有药水酿造完成的最短总时间。

时间复杂度 $O(nm)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为巫师和药水的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Wizards brew in a pipeline; a potion is handed on immediately. $n,m\le 5000$. The state is each wizard’s finish time for the previous potion.
>
> The current potion cannot start before this wizard finished the last one, nor before the previous wizard finished this one. A forward scan yields the bottle’s completion time.
>
> No idle gaps means finish times roll back from the last wizard: $f[i]=f[i+1]-\textit{skill}[i+1]\cdot x$. After every bottle, $f[n-1]$ is the answer.

We define $f[i]$ as the time when wizard $i$ completes the previous potion.

For the current potion $x$, we need to calculate the completion time for each wizard. Let $\textit{tot}$ represent the completion time of the current potion, initially $\textit{tot} = 0$.

For each wizard $i$, the time he starts processing the current potion is $\max(\textit{tot}, f[i])$, and the time required to process this potion is $\textit{skill}[i] \times \textit{mana}[x]$. Therefore, the time he completes this potion is $\max(\textit{tot}, f[i]) + \textit{skill}[i] \times \textit{mana}[x]$. We update $\textit{tot}$ to this value.

Since the brewing process requires that the potion must be immediately passed to the next wizard and processing must start immediately after the current wizard completes their work, we need to update the completion time $f[i]$ for each wizard's previous potion. For the last wizard $n-1$, we directly update $f[n-1]$ to $\textit{tot}$. For other wizards $i$, we can update $f[i]$ by traversing in reverse order, specifically, $f[i] = f[i+1] - \textit{skill}[i+1] \times \textit{mana}[x]$.

Finally, $f[n-1]$ is the minimum total time required to complete brewing all potions.

The time complexity is $O(nm)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of wizards and potions respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 skill 与 mana"]) --> A["初始化数组 f 记各巫师上瓶完工时刻"]
    A --> B{"遍历每瓶药水能量 x?"}
    B -->|"是"| C["正向扫一遍求无等待限制下的最后一名完工时刻 tot"]
    C --> D["置 f[n-1]=tot，从后向前倒推各巫师实际交接完成时刻"]
    D --> B
    B -->|"否"| Z(["返回 f[n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3494 Find the Minimum Amount of Time to Brew Potions.js](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/description/
 */

/**
 * @param {number[]} skill
 * @param {number[]} mana
 * @return {number}
 */
function minTime(skill, mana) {
    const n = skill.length;
    const f = Array(n).fill(0);
    for (const x of mana){
        let tot = 0;
        for(let i = 0; i < n; ++i){
            tot = Math.max(tot, f[i]) + skill[i] * x;
        }
        f[n - 1] = tot;
        for(let i = n - 2; i >= 0; --i){
            f[i] = f[i + 1] - skill[i + 1] * x;
        }
    }
    return f[n - 1];
}
```

### Go

> 源码：[3494 Find the Minimum Amount of Time to Brew Potions.go](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.go)

```go
// @desc see:https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/description/

func minTime(skill []int, mana []int) int64 {
	n := len(skill)
	f := make([]int64, n)
	for _, x := range mana {
		var tot int64
		for i := 0; i < n; i++ {
			tot = max(tot, f[i]) + int64(skill[i])*int64(x)
		}
		f[n-1] = tot
		for i := n - 2; i >= 0; i-- {
			f[i] = f[i+1] - int64(skill[i+1])*int64(x)
		}
	}
	return f[n-1]
}
```

### Rust

> 源码：[3494 Find the Minimum Amount of Time to Brew Potions.rs](./3494%20Find%20the%20Minimum%20Amount%20of%20Time%20to%20Brew%20Potions.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/description/

impl Solution {
    fn prefix_sums(values: Vec<i32>) -> (Box<[u64]>, u64) {
        let mut sum = 0;

        (
            values
                .into_iter()
                .map(|skill| {
                    sum += u64::from(skill.cast_unsigned());
                    sum
                })
                .collect::<Box<_>>(),
            sum,
        )
    }

    pub fn min_time(skill: Vec<i32>, mana: Vec<i32>) -> i64 {
        let (skill, total_skill) = Self::prefix_sums(skill);
        let mut prev_mana = 0;
        let mut start = 0_u64;

        for mana in mana.into_iter().map(i32::cast_unsigned).map(u64::from) {
            let mut offset = 0;
            let mut prev = 0;

            for &skill in &skill {
                let min_start = prev * mana;
                let prev_end = skill * prev_mana;

                if min_start < prev_end {
                    offset = u64::max(offset, prev_end - min_start);
                }

                prev = skill;
            }

            prev_mana = mana;
            start += offset;
        }

        (start + total_skill * prev_mana).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3494](https://leetcode.cn/problems/find-the-minimum-amount-of-time-to-brew-potions/description/) · [LeetCode #3494](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/description/)。

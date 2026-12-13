# [4028. 得到旋转回文字符串的最少操作次数 II (Minimum Operations to Make a Rotated Palindrome II) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/) · [源码文件](./4028%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20II.js)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code> 。</p>

<p>你可以按任意顺序执行以下操作任意次（包括零次）：</p>

<ul>
	<li><strong>递增</strong>：选择任意一个下标 <code>i</code> 并将 <code>s[i]</code> 替换为下一个小写英文字母。<code>'z'</code> 之后的字母是 <code>'a'</code> 。</li>
	<li><strong>左旋</strong>：将字符串的第一个字符移动到末尾。</li>
</ul>

<p>返回使 <code>s</code> 成为 <strong><span data-keyword="palindrome-string">回文串</span></strong> 所需的 <strong>最少</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>
一种最优方案：

<ul>
	<li>左旋字符串：<code>"abc" -&gt; "bca"</code> 。</li>
	<li>递增 <code>'a'</code> 为 <code>'b'</code>：<code>"bca" -&gt; "bcb"</code> 。</li>
	<li><code>"bcb"</code> 是一个回文串。因此，答案是 2 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yb"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将第一个字符递增三次：<code>"yb" -&gt; "zb" -&gt; "ab" -&gt; "bb"</code> 。</li>
	<li><code>"bb"</code> 是一个回文串。因此，答案是 3 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：FFT

> **思考**
>
> 与「旋转回文 I」相同的配对模型， $n$ 升至 $5\times 10^4$，再枚举 $k$ 后线性配对不可行。
>
> 左旋 $k$ 次后，每对回文下标在原串中的下标之和模 $n$ 都等于同一常数 $c=(2k+n-1)\bmod n$，于是问题变成对所有下标和求字母环上较短弧长之和。
>
> 该代价是 $\mathbb{Z}/26\mathbb{Z}$ 上的偶函数，对其 DFT 后做圆周卷积，一次得到全部 $c$ 的代价；再与旋转次数 $k$ 相加取最小。因共轭对称，只需计算 $14$ 个频率。

本题与「得到旋转回文字符串的最少操作次数 I」相同，但 $n$ 可达 $5 \times 10^4$，无法枚举旋转次数后暴力配对。

左旋 $k$ 次后，新串下标 $i$ 对应原串下标 $(i+k) \bmod n$。回文配对 $(i, n-1-i)$ 的原串下标之和为 $2k+n-1$，对所有配对为常数。因此，旋转 $k$ 次后的所有配对，其原串下标之和模 $n$ 都等于 $c = (2k+n-1) \bmod n$。

一对字母的递增代价为环上较短弧长 $\min(d, 26-d)$。将代价函数看作 $\mathbb{Z}/26\mathbb{Z}$ 上的函数，用离散傅里叶变换展开后，对每个频率 $t$，把字符映射为相位 $e^{2\pi i t x / 26}$，再对序列做圆周卷积，即可一次性求出所有下标和 $c$ 对应的配对总代价。由于代价函数是偶函数，只需计算 $t = 0, \ldots, 13$ 共 $14$ 个频率（其余由共轭对称补全）。每个配对被计算两次，再除以 DFT 的 $26$，因此将卷积结果除以 $52$ 并四舍五入即得递增代价。

对每个 $k$，答案候选为 $k$ 加上对应 $c$ 的递增代价，取最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: FFT

> **Thinking**
>
> The pairing model is the same as in the rotated-palindrome I problem, but $n$ reaches $5\times 10^4$, so enumerating $k$ and scanning pairs is no longer feasible.
>
> After $k$ left rotations, every palindromic pair has original indices summing to the same $c=(2k+n-1)\bmod n$ modulo $n$. The remaining work is the total shorter-arc cost for every index-sum $c$.
>
> That cost is an even function on $\mathbb{Z}/26\mathbb{Z}$. Its DFT followed by a circular convolution yields every $c$ at once; we add the rotation count $k$ and take the minimum. Conjugate symmetry leaves only $14$ frequencies.

This problem is the same as "Minimum Operations to Make a Rotated Palindrome I", but $n$ can be as large as $5 \times 10^4$, so enumerating rotations and pairing characters naively is too slow.

After $k$ left rotations, index $i$ in the new string corresponds to index $(i+k) \bmod n$ in the original string. The sum of original indices of a palindrome pair $(i, n-1-i)$ is $2k+n-1$, which is constant for all pairs. Thus, after $k$ rotations, every pair has original-index sum congruent to $c = (2k+n-1) \bmod n$.

The increment cost of two letters is the shorter arc $\min(d, 26-d)$ on the letter ring. Viewing the cost as a function on $\mathbb{Z}/26\mathbb{Z}$ and expanding it by the discrete Fourier transform, we map each character $x$ to the phase $e^{2\pi i t x / 26}$ for each frequency $t$, then compute a circular convolution of the sequence. This yields the total pairing cost for every index-sum $c$ at once. Since the cost function is even, we only need frequencies $t = 0, \ldots, 13$ (the rest follow by conjugate symmetry). Each pair is counted twice, and we also divide by $26$ from the DFT, so dividing the convolution by $52$ and rounding gives the increment cost.

For each $k$, the candidate answer is $k$ plus the increment cost of the corresponding $c$. We take the minimum.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计各旋转 k 下配对之和模 n 等于定值 c"]
    A --> B["预处理字符环距离余弦变换的 14 个共轭频率"]
    B --> C["构造字符分布多项式并执行 FFT 圆周卷积"]
    C --> D["一次性反演还原全部 c 对应的字母替换总代价"]
    D --> E["枚举旋转次数 k 加上替换代价取最小值"]
    E --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

> 源码：[4028 Minimum Operations to Make a Rotated Palindrome II.js](./4028%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/
 */

function minOperations(s) {
    const n = s.length;
    let size = 1;
    while(size < 2 * n){
        size <<= 1;
    }
    const nums = [];
    for (const c of s){
        nums.push(c.charCodeAt(0) - 97);
    }
    const cost = Array(26).fill(0);
    for(let t = 0; t < 26; t++){
        for(let z = 0; z < 26; z++){
            const d = Math.min(z, 26 - z);
            cost[t] += d * Math.cos(-2 * Math.PI * t * z / 26);
        }
    }
    const dp = Array(n).fill(0);
    const re = Array(size).fill(0);
    const im = Array(size).fill(0);
    const bre = Array(size).fill(0);
    const bim = Array(size).fill(0);
    function fft(re, im, inv) {
        const n = re.length;
        for(let i = 1, j = 0; i < n; i++){
            let bit = n >> 1;
            while(j & bit){
                j ^= bit;
                bit >>= 1;
            }
            j ^= bit;
            if (i < j) {
                [re[i], re[j]] = [
                    re[j],
                    re[i]
                ];
                [im[i], im[j]] = [
                    im[j],
                    im[i]
                ];
            }
        }
        for(let len = 2; len <= n; len <<= 1){
            let ang = 2 * Math.PI / len;
            if (inv) {
                ang = -ang;
            }
            const wr = Math.cos(ang);
            const wi = Math.sin(ang);
            const half = len >> 1;
            for(let i = 0; i < n; i += len){
                let cr = 1;
                let ci = 0;
                for(let j = 0; j < half; j++){
                    const x = i + j;
                    const y = x + half;
                    const tr = re[y] * cr - im[y] * ci;
                    const ti = re[y] * ci + im[y] * cr;
                    const ur = re[x];
                    const ui = im[x];
                    re[x] = ur + tr;
                    im[x] = ui + ti;
                    re[y] = ur - tr;
                    im[y] = ui - ti;
                    const nr = cr * wr - ci * wi;
                    const ni = cr * wi + ci * wr;
                    cr = nr;
                    ci = ni;
                }
            }
        }
        if (inv) {
            for(let i = 0; i < n; i++){
                re[i] /= n;
                im[i] /= n;
            }
        }
    }
    for(let t = 0; t < 14; t++){
        const theta = 2 * Math.PI * t / 26;
        for(let i = 0; i < n; i++){
            const angle = theta * nums[i];
            re[i] = Math.cos(angle);
            im[i] = Math.sin(angle);
        }
        for(let i = n; i < size; i++){
            re[i] = 0;
            im[i] = 0;
        }
        fft(re, im, false);
        for(let i = 0; i < size; i++){
            const j = size - i & size - 1;
            const ar = re[i];
            const ai = im[i];
            const br = re[j];
            const bi = -im[j];
            bre[i] = ar * br - ai * bi;
            bim[i] = -(ar * bi + ai * br);
        }
        fft(bre, bim, false);
        const mult = t === 0 || t === 13 ? 1 : 2;
        const factor = mult * cost[t] / size;
        for(let c = 0; c < n; c++){
            dp[c] += factor * (bre[c] + bre[c + n]);
        }
    }
    let ans = Number.MAX_SAFE_INTEGER;
    for(let k = 0; k < n; k++){
        const c = (2 * k + n - 1) % n;
        const d = Math.round(dp[c] / 52);
        ans = Math.min(ans, k + d);
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4028](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/) · [LeetCode #4028](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/)。

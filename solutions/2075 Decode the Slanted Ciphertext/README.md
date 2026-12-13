# [2075. 解码斜向换位密码 (Decode the Slanted Ciphertext)](https://leetcode.cn/problems/decode-the-slanted-ciphertext/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-the-slanted-ciphertext/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-the-slanted-ciphertext/description/) | 源码：[JavaScript](./2075%20Decode%20the%20Slanted%20Ciphertext.js) · [Go](./2075%20Decode%20the%20Slanted%20Ciphertext.go) · [Rust](./2075%20Decode%20the%20Slanted%20Ciphertext.rs)

## 题目描述

<p>字符串 <code>originalText</code> 使用 <strong>斜向换位密码</strong> ，经由 <strong>行数固定</strong> 为 <code>rows</code> 的矩阵辅助，加密得到一个字符串 <code>encodedText</code> 。</p>

<p><code>originalText</code> 先按从左上到右下的方式放置到矩阵中。</p>
<img alt="" src="./images/exa11.png" style="width: 300px; height: 185px;" />
<p>先填充蓝色单元格，接着是红色单元格，然后是黄色单元格，以此类推，直到到达 <code>originalText</code> 末尾。箭头指示顺序即为单元格填充顺序。所有空单元格用 <code>' '</code> 进行填充。矩阵的列数需满足：用 <code>originalText</code> 填充之后，最右侧列 <strong>不为空</strong> 。</p>

<p>接着按行将字符附加到矩阵中，构造&nbsp;<code>encodedText</code> 。</p>
<img alt="" src="./images/exa12.png" style="width: 300px; height: 200px;" />
<p>先把蓝色单元格中的字符附加到 <code>encodedText</code> 中，接着是红色单元格，最后是黄色单元格。箭头指示单元格访问顺序。</p>

<p>例如，如果 <code>originalText = "cipher"</code> 且 <code>rows = 3</code> ，那么我们可以按下述方法将其编码：</p>
<img alt="" src="./images/desc2.png" style="width: 281px; height: 211px;" />
<p>蓝色箭头标识 <code>originalText</code> 是如何放入矩阵中的，红色箭头标识形成 <code>encodedText</code> 的顺序。在上述例子中，<code>encodedText = "ch ie pr"</code> 。</p>

<p>给你编码后的字符串 <code>encodedText</code> 和矩阵的行数 <code>rows</code> ，返回源字符串 <code>originalText</code> 。</p>

<p><strong>注意：</strong><code>originalText</code> <strong>不</strong> 含任何尾随空格 <code>' '</code> 。生成的测试用例满足 <strong>仅存在一个</strong> 可能的 <code>originalText</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>encodedText = "ch   ie   pr", rows = 3
<strong>输出：</strong>"cipher"
<strong>解释：</strong>此示例与问题描述中的例子相同。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/exam1.png" style="width: 250px; height: 168px;" /></p>

<pre>
<strong>输入：</strong>encodedText = "iveo    eed   l te   olc", rows = 4
<strong>输出：</strong>"i love leetcode"
<strong>解释：</strong>上图标识用于编码 originalText 的矩阵。 
蓝色箭头展示如何从 encodedText 找到 originalText 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 300px; height: 51px;" /></p>

<pre>
<strong>输入：</strong>encodedText = "coding", rows = 1
<strong>输出：</strong>"coding"
<strong>解释：</strong>由于只有 1 行，所以 originalText 和 encodedText 是相同的。
</pre>

<p><strong>示例 4：</strong></p>
<img alt="" src="./images/exam3.png" style="width: 150px; height: 101px;" />
<pre>
<strong>输入：</strong>encodedText = " b  ac", rows = 2
<strong>输出：</strong>" abc"
<strong>解释：</strong>originalText 不能含尾随空格，但它可能会有一个或者多个前置空格。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= encodedText.length &lt;= 10<sup>6</sup></code></li>
	<li><code>encodedText</code> 仅由小写英文字母和 <code>' '</code> 组成</li>
	<li><code>encodedText</code> 是对某个 <strong>不含</strong> 尾随空格的 <code>originalText</code> 的一个有效编码</li>
	<li><code>1 &lt;= rows &lt;= 1000</code></li>
	<li>生成的测试用例满足 <strong>仅存在一个</strong> 可能的 <code>originalText</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 密文按行填入矩阵后再沿对角线读出。已知行数则可还原列数，按对角线模拟即可。 $n \le 10^6$，每个字符访问一次。
>
> 从每一列顶出发向右下走，追加字符，最后去掉题面保证的尾随空格。

我们先计算出矩阵的列数 $\textit{cols} = \textit{len}(\textit{encodedText}) / \textit{rows}$，然后按照题目描述的规则，从左上角开始遍历矩阵，将字符添加到答案中。

最后返回答案，注意去掉末尾的空格。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{encodedText}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The plaintext was written by rows and read along diagonals. The column count follows from the length and $\textit{rows}$, so we replay those diagonals. Each character is visited once for $n \le 10^6$.
>
> Start at every top-row column, walk down-right, then `rstrip` the guaranteed trailing spaces.

First, we calculate the number of columns in the matrix $\textit{cols} = \textit{len}(\textit{encodedText}) / \textit{rows}$. Then, following the rules described in the problem, we start traversing the matrix from the top left corner, adding characters to the answer.

Finally, we return the answer, making sure to remove any trailing spaces.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{encodedText}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密文 encodedText 与行数 rows"]) --> A["计算矩阵列数 cols = length 整除 rows"]
    A --> B["枚举首行起始列 k = 0 到 cols - 1"]
    B --> C["沿主对角线方向 (i + 1, j + 1) 依次收集字符"]
    C --> B
    B -->|"扫描完毕"| D["去除结果字符串末尾多余空格"]
    D --> Z(["返回原始明文"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2075 Decode the Slanted Ciphertext.js](./2075%20Decode%20the%20Slanted%20Ciphertext.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-the-slanted-ciphertext/description/
 */

/**
 * @param {string} encodedText
 * @param {number} rows
 * @return {string}
 */
function decodeCiphertext(encodedText, rows) {
    const cols = Math.ceil(encodedText.length / rows);
    const ans = [];
    for(let k = 0; k <= cols; k++){
        for(let i = 0, j = k; i < rows && j < cols; i++, j++){
            ans.push(encodedText[i * cols + j]);
        }
    }
    return ans.join('').trimEnd();
}
```

### Go

> 源码：[2075 Decode the Slanted Ciphertext.go](./2075%20Decode%20the%20Slanted%20Ciphertext.go)

```go
// @desc see:https://leetcode.com/problems/decode-the-slanted-ciphertext/description/

func decodeCiphertext(encodedText string, rows int) string {
	ans := []byte{}
	cols := len(encodedText) / rows
	for j := 0; j < cols; j++ {
		for x, y := 0, j; x < rows && y < cols; x, y = x+1, y+1 {
			ans = append(ans, encodedText[x*cols+y])
		}
	}
	for len(ans) > 0 && ans[len(ans)-1] == ' ' {
		ans = ans[:len(ans)-1]
	}
	return string(ans)
}
```

### Rust

> 源码：[2075 Decode the Slanted Ciphertext.rs](./2075%20Decode%20the%20Slanted%20Ciphertext.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-the-slanted-ciphertext/description/

impl Solution {
    pub fn decode_ciphertext(encoded_text: String, rows: i32) -> String {
        let rows = rows.cast_unsigned() as usize;
        let columns = encoded_text.len() / rows;
        let mut result = Vec::with_capacity(encoded_text.len());
        let mut iter = encoded_text.bytes();

        for _ in 0..columns {
            result.extend(iter.clone().step_by(columns + 1));
            iter.next();
        }

        result.truncate(result.iter().rposition(|&c| c != b' ').map_or(0, |i| i + 1));

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2075](https://leetcode.cn/problems/decode-the-slanted-ciphertext/description/) · [LeetCode #2075](https://leetcode.com/problems/decode-the-slanted-ciphertext/description/)。

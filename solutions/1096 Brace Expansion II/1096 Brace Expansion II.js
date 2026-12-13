/**
 * @desc see:https://leetcode.com/problems/brace-expansion-ii/description/
 */

/**
 * @param {string} expression
 * @return {string[]}
 */
function braceExpansionII(expression) {
    const dfs = (exp)=>{
        const j = exp.indexOf('}');
        if (j === -1) {
            s.add(exp);
            return;
        }
        const i = exp.lastIndexOf('{', j);
        const a = exp.substring(0, i);
        const c = exp.substring(j + 1);
        for (const b of exp.substring(i + 1, j).split(',')){
            dfs(a + b + c);
        }
    };
    const s = new Set();
    dfs(expression);
    return Array.from(s).sort();
}

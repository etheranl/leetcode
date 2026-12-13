/**
 * @desc see:https://leetcode.com/problems/apply-substitutions/description/
 */

function applySubstitutions(replacements, text) {
    const d = {};
    for (const [key, value] of replacements){
        d[key] = value;
    }
    const dfs = (s)=>{
        const i = s.indexOf('%');
        if (i === -1) {
            return s;
        }
        const j = s.indexOf('%', i + 1);
        if (j === -1) {
            return s;
        }
        const key = s.slice(i + 1, j);
        const replacement = dfs(d[key] ?? '');
        return s.slice(0, i) + replacement + dfs(s.slice(j + 1));
    };
    return dfs(text);
}

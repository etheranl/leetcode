/**
 * @desc see:https://leetcode.com/problems/unique-email-groups/description/
 */

function uniqueEmailGroups(emails) {
    const st = new Set();
    for (const email of emails){
        let [local, domain] = email.split('@');
        local = local.split('+')[0].replace(/\./g, '').toLowerCase();
        domain = domain.toLowerCase();
        const normalized = local + '@' + domain;
        st.add(normalized);
    }
    return st.size;
}

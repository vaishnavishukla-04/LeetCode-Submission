/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
     
        let cnt1 = 0, cnt2 = 0;
        let cand1 = null, cand2 = null;

     
        for (let num of nums) {
            if (cnt1 === 0 && num !== cand2) {
                cand1 = num;
                cnt1 = 1;
            } else if (cnt2 === 0 && num !== cand1) {
                cand2 = num;
                cnt2 = 1;
            } else if (num === cand1) {
                cnt1++;
            } else if (num === cand2) {
                cnt2++;
            } else {
                cnt1--;
                cnt2--;
            }
        }

        cnt1 = 0;
        cnt2 = 0;
        for (let num of nums) {
            if (num === cand1) cnt1++;
            else if (num === cand2) cnt2++;
        }

        const result = [];
        const threshold = Math.floor(nums.length / 3);

        if (cnt1 > threshold) result.push(cand1);
        if (cnt2 > threshold) result.push(cand2);

        return result;
    }
 
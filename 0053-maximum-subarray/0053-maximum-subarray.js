/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
     
        let sum = 0;
        let maxi = -Infinity; 


        let start = 0;
        let ansStart = -1;
        let ansEnd = -1;

        for (let i = 0; i < nums.length ; i++) {
            if (sum === 0) {
                start = i;
            }

            sum += nums[i];

            if (sum > maxi) {
                maxi = sum;
                ansStart = start;
                ansEnd = i;
            }

            if (sum < 0) {
                sum = 0;
            }
        }

        

        return maxi;
    }

 
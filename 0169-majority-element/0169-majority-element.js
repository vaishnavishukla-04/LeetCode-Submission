/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let cnt=0;
    let el;
    for(let i=0 ; i<nums.length ; i++){
        if(cnt ==0){
            cnt = 1;
            el=nums[i];
        }
else if(nums[i]===el){
    cnt++;
}
else{cnt--}    
};
let cnt1=0;
for(let i =0 ; i < nums.length; i++){
    if(nums[i]===el){
        cnt1++;
    }
}
if(cnt1 >Math.floor(nums.length/2)){
    return el;
}}
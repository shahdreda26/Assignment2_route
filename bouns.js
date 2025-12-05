let o=[]
let result 
let i

var findKthPositive = function(arr, k) {
    arr.sort()
    for(i = 1 ; o.length < k ; i++){
        if(Number(i)>0){
            if(!arr.includes(i) )
                {
                    o.push(i)
                    if(o.length==k)
                    {
                        result=i
                        break
                }  }
        } }
 return result
};
//console.log(findKthPositive( [2,3,4,7,11],  5))
console.log(findKthPositive( [1,2,3,4],  2))
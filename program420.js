function SumFactor(no)
{
    
    let iSum = 0
  for(let i=1;i<=no/2;i++)

{
    if(no % i == 0)
    {
        iSum = iSum + i
    }
    
    
}
return iSum

}

let value = 12
let iret = 0
iret = SumFactor(value)
console.log("summation of factor is:"+iret)
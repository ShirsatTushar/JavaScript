function Summation(Brr)
{
    let isum = 0
  for(let i=0;i<Brr.length;i++ )
{
    isum = isum + Brr[i]
    
    
}
return isum

}

Arr = [11,21,51,101,111,121]
let iret = 0
iret = Summation(Arr)
console.log("Summation is :"+iret)
function Maximum(Brr)
{
    let imax = 0
  for(let i=0;i<Brr.length;i++ )
{
    imax = Brr[0]
    if(imax<Arr[i])
    {
        imax = Arr[i]
    }
    
    
}
return imax

}

Arr = [78,55,80,10,150,11]
let iret = 0
iret = Maximum(Arr)
console.log("Maximum is :"+iret)
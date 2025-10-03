function CheckPerfect(no)
{
    
    let iSum = 0
    
  for(let i=1;i<=no/2;i++)

{
    if(no % i == 0)
    {
        iSum = iSum + i
    }
    if(iSum ==no)
    {
        return true
    }
    else
    {
        return false
    }
    
    
}


}

let value = 12
let bret = false
bret = CheckPerfect(value)
if(bret == true)
{
    console.log(value+"is perfect number")
}
else
{
    console.log(value+"is not perfect number")
}